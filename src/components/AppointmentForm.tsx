import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CONTACT_CONTENT,
  type LanguageCode,
} from '../lib/clinicData';
import { createAppointment } from '../lib/supabase';

interface AppointmentFormProps {
  lang: LanguageCode;
  initialServiceId?: string;
  initialNote?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  lang,
  initialNote = '',
}) => {
  const content = CONTACT_CONTENT[lang];

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState('CFD-2026-841');
  const [patientType, setPatientType] = useState(content.patientTypes[0].id);
  const [timeSlot, setTimeSlot] = useState(content.timeSlots[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(initialNote);

  useEffect(() => {
    if (initialNote) setMessage(initialNote);
  }, [initialNote]);

  const selectedPatientTypeObj =
    content.patientTypes.find((pt) => pt.id === patientType) ||
    content.patientTypes[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const randomNum = Math.floor(100 + Math.random() * 900);
    const newRef = `CFD-2026-${randomNum}`;
    setReferenceCode(newRef);

    const selectedSlot =
      content.timeSlots.find((t) => t.id === timeSlot) || content.timeSlots[0];

    await createAppointment({
      reference_code: newRef,
      patient_name: name,
      phone,
      email,
      patient_type: patientType,
      service_id: patientType,
      service_title: selectedPatientTypeObj.label,
      time_slot: `${selectedSlot.label} (${selectedSlot.hours})`,
      notes: message,
    });

    setSubmitting(false);
    setSubmitted(true);

    const waText = encodeURIComponent(
      lang === 'ar'
        ? `مرحباً د. سعيد محمد ياسين (Cabinet Family Dental فاس)، أود حجز موعد [${newRef}]\nالاسم: ${name}\nالهاتف: ${phone}\nالعلاج: ${selectedPatientTypeObj.label}\nالفترة: ${selectedSlot.label} (${selectedSlot.hours})\nملاحظات: ${message}`
        : `Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite prendre rendez-vous [${newRef}]\nNom: ${name}\nTél: ${phone}\nSoin: ${selectedPatientTypeObj.label}\nCréneau: ${selectedSlot.label} (${selectedSlot.hours})\nMessage: ${message}`
    );
    window.open(
      `https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${waText}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  if (submitted) {
    const whatsappMessage = encodeURIComponent(
      `Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite confirmer mon rendez-vous [${referenceCode}] pour ${selectedPatientTypeObj.label}. Nom: ${name}, Tél: ${phone}.`
    );

    return (
      <div className="rounded-2xl border border-[#10B981]/30 bg-[#F0F9FF] p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-[#0EA5E9] flex items-center justify-center text-white mx-auto shadow-md">
          <CheckCircle2 className="w-7 h-7 text-[#14B8A6]" />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#D8EEF8] font-mono-tabular text-xs font-bold text-[#0EA5E9]">
              REF: {referenceCode}
            </span>
          </div>
          <h3 className="text-xl font-bold text-[#0F2942]">
            {content.successTitle}
          </h3>
          <p className="text-sm text-[#3B5B76] max-w-md mx-auto">
            {content.success}
          </p>
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-xl border border-[#D8EEF8] p-4 text-start text-xs sm:text-sm space-y-2 max-w-md mx-auto">
          <div className="flex justify-between">
            <span className="text-[#64829A]">Patient:</span>
            <span className="font-semibold text-[#0F2942]">{name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64829A]">Service:</span>
            <span className="font-semibold text-[#0EA5E9]">
              {selectedPatientTypeObj.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64829A]">Phone:</span>
            <span className="font-mono-tabular font-semibold text-[#0F2942]">
              {phone}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64829A]">Location:</span>
            <span className="font-medium text-[#0F2942]">1er étage, App 2, N° 56,zouagha Haut, Fès</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0EA5E9] text-white text-xs sm:text-sm font-semibold hover:bg-[#0284C7] transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#14B8A6]" />
            <span>WhatsApp ({CLINIC_INFO.phones[1]})</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#D8EEF8] bg-white text-xs sm:text-sm font-semibold text-[#3B5B76] hover:text-[#0F2942] cursor-pointer"
          >
            {lang === 'fr' ? 'Nouvelle demande' : lang === 'ar' ? 'طلب جديد' : 'Book Another'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Patient Profile Selector Pills */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#3B5B76] mb-2">
          {content.patientTypeLabel}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {content.patientTypes.map((pt) => (
            <button
              key={pt.id}
              type="button"
              onClick={() => setPatientType(pt.id)}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                patientType === pt.id
                  ? 'border-[#0EA5E9] bg-[#0EA5E9] text-white shadow-xs'
                  : 'border-[#D8EEF8] bg-[#F8FDFF] text-[#3B5B76] hover:bg-white'
              }`}
            >
              {pt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Time Window */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#3B5B76] mb-1.5">
          {content.timeSlotLabel}
        </label>
        <div className="relative">
          <Clock className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0EA5E9]" />
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full ps-10 pe-4 py-3 rounded-xl border border-[#D8EEF8] bg-[#F8FDFF] text-sm font-medium text-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9] outline-none transition-all"
          >
            {content.timeSlots.map((slot) => (
              <option key={slot.id} value={slot.id}>
                {slot.label} ({slot.hours})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Name & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="field">
          <label className="block text-sm font-medium text-[#0F2942] mb-1">
            {content.namePlaceholder}
          </label>
          <div className="relative">
            <User className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64829A]" />
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={content.namePlaceholder}
              required
              className="w-full ps-10 pe-4 py-3 rounded-xl border border-[#D8EEF8] bg-white text-sm focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9] outline-none transition-all"
            />
          </div>
        </div>

        <div className="field">
          <label className="block text-sm font-medium text-[#0F2942] mb-1">
            {content.phonePlaceholder}
          </label>
          <div className="relative">
            <Phone className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64829A]" />
            <input
              type="tel"
              name="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="06 XX XX XX XX"
              required
              className="w-full ps-10 pe-4 py-3 rounded-xl border border-[#D8EEF8] bg-white text-sm font-mono-tabular focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9] outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="field">
        <label className="block text-sm font-medium text-[#0F2942] mb-1">
          {content.emailPlaceholder}
        </label>
        <div className="relative">
          <Mail className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64829A]" />
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={content.emailPlaceholder}
            required
            className="w-full ps-10 pe-4 py-3 rounded-xl border border-[#D8EEF8] bg-white text-sm focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9] outline-none transition-all"
          />
        </div>
      </div>

      {/* Message / Symptoms */}
      <div className="field">
        <label className="block text-sm font-medium text-[#0F2942] mb-1">
          {content.messagePlaceholder}
        </label>
        <div className="relative">
          <Calendar className="absolute start-3.5 top-3.5 w-4 h-4 text-[#64829A]" />
          <textarea
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={content.messagePlaceholder}
            rows={3}
            required
            className="w-full ps-10 pe-4 py-3 rounded-xl border border-[#D8EEF8] bg-white text-sm focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9] outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 px-5 rounded-xl bg-[#0EA5E9] text-white font-semibold text-sm sm:text-base hover:bg-[#0284C7] shadow-lg shadow-[#0EA5E9]/20 transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4 text-white" />
          <span>
            {submitting
              ? lang === 'ar'
                ? 'جاري الحفظ...'
                : 'Enregistrement...'
              : content.bookLabel}
          </span>
        </button>

        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${encodeURIComponent(
            lang === 'ar'
              ? `مرحباً د. سعيد محمد ياسين (Cabinet Family Dental فاس)، أود حجز موعد لـ ${selectedPatientTypeObj.label}.`
              : `Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite prendre rendez-vous pour ${selectedPatientTypeObj.label}.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 px-5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#10B981]/20 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-4 h-4 text-white" />
          <span>
            {lang === 'ar' ? 'احجز موعدًا WhatsApp' : 'Prendre RDV WhatsApp'}
          </span>
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-[#64829A]">
        <Link
          to="/privacy"
          className="inline-flex items-center gap-1 text-[#0EA5E9] hover:underline font-semibold"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>
            {lang === 'ar'
              ? 'سياسة الخصوصية وحماية البيانات'
              : lang === 'fr'
              ? 'Politique de Confidentialité'
              : 'Privacy Policy'}
          </span>
        </Link>
      </div>

      <p className="text-xs text-[#3B5B76] text-center">
        {lang === 'fr'
          ? 'Ou appelez-nous directement au '
          : lang === 'ar'
          ? 'أو اتصل بنا مباشرة على '
          : 'Or call us directly at '}
        <a
          href={`tel:${CLINIC_INFO.phoneClean[0]}`}
          className="text-[#0EA5E9] font-mono-tabular font-semibold hover:underline"
        >
          {CLINIC_INFO.phones[0]}
        </a>{' '}
        /{' '}
        <a
          href={`tel:${CLINIC_INFO.phoneClean[1]}`}
          className="text-[#0EA5E9] font-mono-tabular font-semibold hover:underline"
        >
          {CLINIC_INFO.phones[1]}
        </a>
      </p>
    </form>
  );
};
