import React from 'react';
import { X, ShieldCheck, CheckCircle2, Calendar, Phone } from 'lucide-react';
import {
  CLINIC_INFO,
  type DentalServiceItem,
  type LanguageCode,
} from '../lib/clinicData';
import { ServiceIconMap, GeneralCareIcon } from './DentalIcons';

interface ServiceDetailModalProps {
  service: DentalServiceItem | null;
  lang: LanguageCode;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  lang,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  const IconComponent = ServiceIconMap[service.icon] || GeneralCareIcon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#F8FDFF] border border-[#D8EEF8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#0EA5E9] text-white p-6 sm:p-8 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0">
              <IconComponent className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#14B8A6] text-white text-xs font-semibold mb-2">
                {service.badge}
              </span>
              <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="text-sm text-white/80 mt-1">
                {CLINIC_INFO.doctor[lang]} • Cabinet Family Dental Fès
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

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-[#0F2942] text-base leading-relaxed">
            {service.description}
          </p>

          {/* Meta Pill */}
          <div className="p-3.5 rounded-xl bg-white border border-[#D8EEF8] flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0EA5E9] shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#64829A] font-semibold">
                {lang === 'fr' ? 'Protocole Confort' : lang === 'ar' ? 'معيار الراحة' : 'Comfort Standard'}
              </p>
              <p className="text-sm font-semibold text-[#0F2942]">
                {service.comfortLevel}
              </p>
            </div>
          </div>

          {/* 3-Step Clinical Protocol */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-3">
              {lang === 'fr'
                ? 'Protocole Clinique en 3 Étapes'
                : lang === 'ar'
                ? 'البروتوكول العلاجي في 3 مراحل'
                : '3-Stage Clinical Protocol'}
            </h4>
            <div className="space-y-3">
              {service.protocolSteps.map((step, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-white border border-[#D8EEF8] space-y-1"
                >
                  <p className="text-sm font-bold text-[#0F2942]">{step.step}</p>
                  <p className="text-xs sm:text-sm text-[#3B5B76] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights & Suitability */}
          <div className="p-4 rounded-xl bg-[#F0F9FF] border border-[#0EA5E9]/15 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
              {lang === 'fr' ? 'Indications' : lang === 'ar' ? 'مناسب لـ' : 'Recommended For'}
            </p>
            <p className="text-sm text-[#0F2942] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
              <span>{service.patientSuitability}</span>
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 sm:px-8 border-t border-[#D8EEF8] bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={`tel:${CLINIC_INFO.phoneClean[0]}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D8EEF8] text-sm font-semibold text-[#0F2942] hover:bg-[#F8FDFF]"
          >
            <Phone className="w-4 h-4 text-[#0EA5E9]" />
            <span className="font-mono-tabular">{CLINIC_INFO.phones[0]}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              const id = service.id;
              onClose();
              onBookService(id);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#14B8A6]" />
            <span>
              {lang === 'fr'
                ? `Prendre RDV pour ${service.title}`
                : lang === 'ar'
                ? `احجز موعدًا لـ ${service.title}`
                : `Book Appointment for ${service.title}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
