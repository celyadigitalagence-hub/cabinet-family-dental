import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface AppointmentRecord {
  id?: string;
  reference_code: string;
  patient_name: string;
  phone: string;
  email: string;
  patient_type: string;
  service_id: string;
  service_title: string;
  time_slot: string;
  notes: string;
  status: 'pending' | 'confirmed';
  created_at: string;
  synced_to_supabase?: boolean;
}

const CONFIG_STORAGE_KEY = 'cfd_supabase_config';
const LOCAL_APPOINTMENTS_KEY = 'cfd_appointments_records';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export function getSupabaseConfig(): SupabaseConfig {
  const envUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SupabaseConfig;
        if (parsed.url && parsed.anonKey) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  return { url: envUrl, anonKey: envKey };
}

export function saveSupabaseConfig(config: SupabaseConfig): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  }
}

export function isSupabaseConfigured(): boolean {
  const { url, anonKey } = getSupabaseConfig();
  return Boolean(url && anonKey && url.startsWith('https://'));
}

export function getSupabaseClient(): SupabaseClient | null {
  const { url, anonKey } = getSupabaseConfig();
  if (!url || !anonKey || !url.startsWith('https://')) {
    return null;
  }
  try {
    return createClient(url, anonKey);
  } catch {
    return null;
  }
}

export function getLocalAppointments(): AppointmentRecord[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_APPOINTMENTS_KEY);
    return raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalAppointment(record: AppointmentRecord): void {
  if (typeof localStorage === 'undefined') return;
  const current = getLocalAppointments();
  const updated = [record, ...current.filter((r) => r.reference_code !== record.reference_code)];
  localStorage.setItem(LOCAL_APPOINTMENTS_KEY, JSON.stringify(updated));
}

export async function createAppointment(
  record: Omit<AppointmentRecord, 'created_at' | 'status' | 'synced_to_supabase'>
): Promise<{ data: AppointmentRecord; syncedToSupabase: boolean; errorMessage?: string }> {
  const fullRecord: AppointmentRecord = {
    ...record,
    status: 'pending',
    created_at: new Date().toISOString(),
    synced_to_supabase: false,
  };

  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('appointments').insert([
        {
          reference_code: fullRecord.reference_code,
          patient_name: fullRecord.patient_name,
          phone: fullRecord.phone,
          email: fullRecord.email,
          patient_type: fullRecord.patient_type,
          service_id: fullRecord.service_id,
          service_title: fullRecord.service_title,
          time_slot: fullRecord.time_slot,
          notes: fullRecord.notes,
          status: fullRecord.status,
          created_at: fullRecord.created_at,
        },
      ]);

      if (!error) {
        fullRecord.synced_to_supabase = true;
        saveLocalAppointment(fullRecord);
        return { data: fullRecord, syncedToSupabase: true };
      } else {
        saveLocalAppointment(fullRecord);
        return {
          data: fullRecord,
          syncedToSupabase: false,
          errorMessage: error.message,
        };
      }
    } catch (err) {
      saveLocalAppointment(fullRecord);
      return {
        data: fullRecord,
        syncedToSupabase: false,
        errorMessage: err instanceof Error ? err.message : 'Supabase network error',
      };
    }
  }

  saveLocalAppointment(fullRecord);
  return { data: fullRecord, syncedToSupabase: false };
}

export async function fetchAllAppointments(): Promise<{
  records: AppointmentRecord[];
  source: 'supabase' | 'local';
}> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('appointments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (!error && data) {
        return {
          records: (data as AppointmentRecord[]).map((r) => ({
            ...r,
            synced_to_supabase: true,
          })),
          source: 'supabase',
        };
      }
    } catch {
      // fallback to local
    }
  }

  return {
    records: getLocalAppointments(),
    source: 'local',
  };
}

export const SUPABASE_SQL_SCHEMA = `-- SQL Script for Supabase SQL Editor (Cabinet Family Dental - Dr. Said Mohammed Yassine)
create table if not exists public.appointments (
  id uuid default gen_random_uuid() primary key,
  reference_code text not null unique,
  patient_name text not null,
  phone text not null,
  email text,
  patient_type text not null,
  service_id text not null,
  service_title text not null,
  time_slot text not null,
  notes text,
  status text default 'pending',
  created_at timestamptz default now()
);

alter table public.appointments enable row level security;

create policy "Allow public appointment inserts"
  on public.appointments for insert
  to anon
  with check (true);

create policy "Allow reading appointments"
  on public.appointments for select
  to anon
  using (true);`;
