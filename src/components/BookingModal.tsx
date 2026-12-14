import React from 'react';
import { X, MapPin, Phone, Clock } from 'lucide-react';
import { CLINIC_INFO, CONTACT_CONTENT, type LanguageCode } from '../lib/clinicData';
import { AppointmentForm } from './AppointmentForm';
import { ToothCrestIcon } from './DentalIcons';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
  initialServiceId?: string;
  initialNote?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialServiceId,
  initialNote,
}) => {
  if (!isOpen) return null;

  const content = CONTACT_CONTENT[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#F8FDFF] border border-[#D8EEF8] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="bg-[#0EA5E9] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <ToothCrestIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold">{content.bookLabel}</h3>
              <p className="text-xs text-white/80">
                Cabinet Family Dental — {CLINIC_INFO.doctor[lang]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Clinic Info Strip */}
        <div className="bg-[#E0F2FE] border-b border-[#D8EEF8] px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#3B5B76]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#0F2942]">
            <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
            {CLINIC_INFO.address[lang]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#0EA5E9]" />
            {CLINIC_INFO.hours[lang]}
          </span>
          <a
            href={`tel:${CLINIC_INFO.phoneClean[0]}`}
            className="inline-flex items-center gap-1 font-mono-tabular font-bold text-[#0EA5E9]"
          >
            <Phone className="w-3.5 h-3.5" />
            {CLINIC_INFO.phones[0]}
          </a>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto bg-white">
          <AppointmentForm
            lang={lang}
            initialServiceId={initialServiceId}
            initialNote={initialNote}
          />
        </div>
      </div>
    </div>
  );
};
