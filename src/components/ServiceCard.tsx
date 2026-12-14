import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { type DentalServiceItem, type LanguageCode } from '../lib/clinicData';
import { ServiceIconMap, GeneralCareIcon } from './DentalIcons';

interface ServiceCardProps {
  service: DentalServiceItem;
  lang: LanguageCode;
  onSelectService?: (service: DentalServiceItem) => void;
  onBookService?: (serviceId: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  lang,
  onSelectService,
  onBookService,
}) => {
  const IconComponent = ServiceIconMap[service.icon] || GeneralCareIcon;

  const protocolLabel =
    lang === 'fr'
      ? 'Protocole & Détails'
      : lang === 'ar'
      ? 'تفاصيل العلاج'
      : 'View Protocol';

  const bookLabel =
    lang === 'fr'
      ? 'Réserver'
      : lang === 'ar'
      ? 'احجز الآن'
      : 'Book Visit';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22 }}
      className="group card-atelier rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all"
    >
      <div>
        {/* Top Row: Icon + Badge */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-13 h-13 rounded-2xl bg-[#F0F9FF] border border-[#D8EEF8] flex items-center justify-center text-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8FDFF] border border-[#D8EEF8] text-[11px] font-semibold text-[#3B5B76]">
            <Sparkles className="w-3 h-3 text-[#14B8A6]" />
            {service.badge}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-[#0F2942] mb-2 group-hover:text-[#0EA5E9] transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-[#3B5B76] leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Key Clinical Highlights */}
        <ul className="space-y-2 mb-6 border-t border-[#D8EEF8]/70 pt-4">
          {service.highlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs sm:text-sm text-[#0F2942]/90"
            >
              <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Footer: Actions */}
      <div className="pt-4 border-t border-[#D8EEF8]/70 flex items-center justify-end gap-2">
        <div className="flex items-center gap-2">
          {onSelectService && (
            <button
              type="button"
              onClick={() => onSelectService(service)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#3B5B76] hover:text-[#0F2942] hover:bg-[#E0F2FE] transition-colors cursor-pointer"
            >
              {protocolLabel}
            </button>
          )}
          {onBookService && (
            <button
              type="button"
              onClick={() => onBookService(service.id)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#F0F9FF] text-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>{bookLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
