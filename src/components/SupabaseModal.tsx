import React, { useState, useEffect } from 'react';
import {
  X,
  Database,
  CheckCircle2,
  Copy,
  Check,
  RefreshCw,
  KeyRound,
  Calendar,
  Phone,
} from 'lucide-react';
import {
  getSupabaseConfig,
  saveSupabaseConfig,
  isSupabaseConfigured,
  fetchAllAppointments,
  SUPABASE_SQL_SCHEMA,
  type AppointmentRecord,
} from '../lib/supabase';
import { type LanguageCode } from '../lib/clinicData';

interface SupabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
}

export const SupabaseModal: React.FC<SupabaseModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'settings' | 'sql'>('appointments');
  const [url, setUrl] = useState('');
  const [anonKey, setAnonKey] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [dataSource, setDataSource] = useState<'supabase' | 'local'>('local');
  const [loading, setLoading] = useState(false);

  const loadAppointments = async () => {
    setLoading(true);
    const res = await fetchAllAppointments();
    setAppointments(res.records);
    setDataSource(res.source);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      const cfg = getSupabaseConfig();
      setUrl(cfg.url);
      setAnonKey(cfg.anonKey);
      loadAppointments();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const connected = isSupabaseConfigured();

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    saveSupabaseConfig({ url: url.trim(), anonKey: anonKey.trim() });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
    loadAppointments();
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-[#F8FDFF] border border-[#D8EEF8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">
                  {lang === 'ar'
                    ? 'قاعدة بيانات العيادة (Supabase)'
                    : lang === 'fr'
                    ? 'Base de Données Supabase — Cabinet'
                    : 'Supabase Clinic Database'}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    connected
                      ? 'bg-[#10B981] text-white'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {connected
                    ? lang === 'ar'
                      ? 'متصل بـ Supabase'
                      : 'Supabase Connected'
                    : lang === 'ar'
                    ? 'الوضع المحلي / جاهز للربط'
                    : 'Ready to Connect'}
                </span>
              </div>
              <p className="text-xs text-white/85">
                Cabinet Family Dental — Dr. Said Mohammed Yassine
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-[#F0F9FF] border-b border-[#D8EEF8] px-6 py-2.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('appointments')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'appointments'
                ? 'bg-[#0EA5E9] text-white shadow-2xs'
                : 'text-[#3B5B76] hover:bg-white'
            }`}
          >
            {lang === 'ar'
              ? `المواعيد المسجلة (${appointments.length})`
              : lang === 'fr'
              ? `Rendez-vous enregistrés (${appointments.length})`
              : `Saved Appointments (${appointments.length})`}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#0EA5E9] text-white shadow-2xs'
                : 'text-[#3B5B76] hover:bg-white'
            }`}
          >
            {lang === 'ar'
              ? 'إعدادات الربط بـ Supabase'
              : lang === 'fr'
              ? 'Connexion Supabase (URL & Key)'
              : 'Supabase Credentials'}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sql')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'sql'
                ? 'bg-[#0EA5E9] text-white shadow-2xs'
                : 'text-[#3B5B76] hover:bg-white'
            }`}
          >
            {lang === 'ar' ? 'جدول SQL (Appointments)' : 'SQL Schema'}
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-white">
          {activeTab === 'appointments' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#3B5B76]">
                  {dataSource === 'supabase'
                    ? lang === 'ar'
                      ? 'يتم الجلب مباشرة من جدول public.appointments في Supabase'
                      : 'Live records synced from Supabase public.appointments table'
                    : lang === 'ar'
                    ? 'المواعيد المحفوظة (يتم مزامنتها تلقائياً مع Supabase فور إدخال المفاتيح)'
                    : 'Appointments log (auto-syncs with Supabase public.appointments)'}
                </p>
                <button
                  type="button"
                  onClick={loadAppointments}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8EEF8] bg-[#F8FDFF] text-xs font-semibold text-[#0EA5E9] hover:bg-[#F0F9FF] cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>{lang === 'ar' ? 'تحديث' : 'Refresh'}</span>
                </button>
              </div>

              {appointments.length === 0 ? (
                <div className="p-8 rounded-2xl border border-[#D8EEF8] bg-[#F8FDFF] text-center space-y-2">
                  <Calendar className="w-8 h-8 text-[#0EA5E9] mx-auto" />
                  <p className="text-sm font-bold text-[#0F2942]">
                    {lang === 'ar'
                      ? 'لا توجد مواعيد مسجلة بعد'
                      : lang === 'fr'
                      ? 'Aucun rendez-vous enregistré pour le moment'
                      : 'No appointments recorded yet'}
                  </p>
                  <p className="text-xs text-[#64829A]">
                    {lang === 'ar'
                      ? 'أي موعد يتم حجزه من استمارة الموقع سيظهر هنا ويُحفظ في Supabase.'
                      : 'Any appointment booked via the clinic form will appear here and sync to Supabase.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {appointments.map((apt, idx) => (
                    <div
                      key={apt.reference_code + idx}
                      className="p-4 rounded-2xl border border-[#D8EEF8] bg-[#F8FDFF] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#E0F2FE] text-[#0284C7] font-mono-tabular text-xs font-bold">
                            {apt.reference_code}
                          </span>
                          <span className="font-bold text-sm text-[#0F2942]">
                            {apt.patient_name}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-[#F0F9FF] border border-[#D8EEF8] text-[#14B8A6] font-semibold">
                            {apt.service_title}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#3B5B76]">
                          <span className="inline-flex items-center gap-1 font-mono-tabular">
                            <Phone className="w-3 h-3 text-[#0EA5E9]" />
                            {apt.phone}
                          </span>
                          <span>•</span>
                          <span>{apt.time_slot}</span>
                          {apt.notes && (
                            <>
                              <span>•</span>
                              <span className="italic">{apt.notes}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            apt.synced_to_supabase
                              ? 'bg-[#ECFDF5] text-[#10B981]'
                              : 'bg-[#F0F9FF] text-[#0284C7]'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {apt.synced_to_supabase ? 'Supabase Cloud' : 'Saved'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <form onSubmit={handleSaveConfig} className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F0F9FF] border border-[#D8EEF8] text-xs text-[#3B5B76] leading-relaxed">
                {lang === 'ar'
                  ? 'أدخل رابط مشروع Supabase (Project URL) والمفتاح العام (Anon Public Key) لربط استمارة حجز المواعيد مباشرة بقاعدة بيانات عيادة د. سعيد محمد ياسين.'
                  : lang === 'fr'
                  ? 'Entrez l’URL de votre projet Supabase et la clé publique (anon key) pour synchroniser automatiquement tous les rendez-vous dans la table public.appointments.'
                  : 'Enter your Supabase Project URL and Anon Key (or configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY) to sync all clinic appointments directly to Supabase.'}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                  Supabase Project URL (VITE_SUPABASE_URL)
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://your-project-id.supabase.co"
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF8] bg-[#F8FDFF] text-sm font-mono-tabular focus:bg-white focus:ring-2 focus:ring-[#0EA5E9] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                  Supabase Anon Public Key (VITE_SUPABASE_ANON_KEY)
                </label>
                <div className="relative">
                  <KeyRound className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64829A]" />
                  <input
                    type="text"
                    value={anonKey}
                    onChange={(e) => setAnonKey(e.target.value)}
                    placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    className="w-full ps-10 pe-4 py-3 rounded-xl border border-[#D8EEF8] bg-[#F8FDFF] text-sm font-mono-tabular focus:bg-white focus:ring-2 focus:ring-[#0EA5E9] outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                {savedNotice ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10B981]">
                    <CheckCircle2 className="w-4 h-4" />
                    {lang === 'ar'
                      ? 'تم حفظ إعدادات Supabase بنجاح!'
                      : 'Supabase configuration saved!'}
                  </span>
                ) : (
                  <span />
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  {lang === 'ar'
                    ? 'حفظ وتفعيل الربط بـ Supabase'
                    : lang === 'fr'
                    ? 'Enregistrer & Connecter Supabase'
                    : 'Save & Connect Supabase'}
                </button>
              </div>
            </form>
          )}

          {activeTab === 'sql' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#3B5B76]">
                  {lang === 'ar'
                    ? 'انسخ هذا الكود وشغّله في Supabase SQL Editor لإنشاء جدول المواعيد:'
                    : 'Run this SQL script inside your Supabase SQL Editor to create the appointments table:'}
                </p>
                <button
                  type="button"
                  onClick={handleCopySql}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0F9FF] border border-[#D8EEF8] text-xs font-bold text-[#0EA5E9] hover:bg-[#E0F2FE] cursor-pointer"
                >
                  {copiedSql ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy SQL</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-[#0F2942] text-[#E0F2FE] text-xs font-mono-tabular overflow-x-auto leading-relaxed">
                {SUPABASE_SQL_SCHEMA}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
