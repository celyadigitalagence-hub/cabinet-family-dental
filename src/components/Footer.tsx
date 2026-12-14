import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import {
  CLINIC_INFO,
  FOOTER_CONTENT,
  NAV_LINKS,
  type LanguageCode,
} from '../lib/clinicData';
import { ToothCrestIcon } from './DentalIcons';

interface FooterProps {
  lang: LanguageCode;
  onOpenBooking: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenBooking }) => {
  const content = FOOTER_CONTENT[lang];
  const navLinks = NAV_LINKS[lang];

  return (
    <footer className="border-t border-[#D8EEF8] bg-gradient-to-b from-[#F0F9FF] via-[#E0F2FE]/50 to-[#ECFEFF] text-[#0F2942]">
      {/* Top Emergency & Quick Appointment Strip */}
      <div className="border-b border-[#D8EEF8] bg-white/80 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center md:text-start">
            <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[#0F2942] font-bold text-sm sm:text-base">
                {CLINIC_INFO.doctor[lang]} — {CLINIC_INFO.title[lang]}
              </p>
              <p className="text-xs sm:text-sm text-[#3B5B76]">
                {CLINIC_INFO.address[lang]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phoneClean[0]}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#BAE6FD] hover:border-[#0EA5E9] text-[#0F2942] text-sm font-mono-tabular font-semibold shadow-2xs transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0EA5E9]" />
              {CLINIC_INFO.phones[0]}
            </a>
            <a
              href={`tel:${CLINIC_INFO.phoneClean[1]}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#BAE6FD] hover:border-[#14B8A6] text-[#0F2942] text-sm font-mono-tabular font-semibold shadow-2xs transition-colors"
            >
              <Phone className="w-4 h-4 text-[#14B8A6]" />
              {CLINIC_INFO.phones[1]}
            </a>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${encodeURIComponent(
                lang === 'ar'
                  ? 'مرحباً د. سعيد محمد ياسين (Cabinet Family Dental فاس)، أود حجز موعد في العيادة.'
                  : 'Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite prendre rendez-vous.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold shadow-sm shadow-[#10B981]/20 transition-all cursor-pointer"
            >
              <span>
                {lang === 'fr'
                  ? 'Prendre RDV WhatsApp'
                  : 'احجز موعدًا WhatsApp'}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Doctor */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#14B8A6] flex items-center justify-center text-white shadow-sm shadow-[#0EA5E9]/20">
                <ToothCrestIcon className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-[#0F2942] tracking-tight">
                Cabinet Family Dental
              </span>
            </div>
            <p className="text-sm text-[#3B5B76] leading-relaxed">
              {content.tagline}
            </p>
            <div className="pt-1 flex flex-col gap-1 text-sm">
              <span className="text-[#0F2942] font-bold">
                {CLINIC_INFO.doctor[lang]}
              </span>
              <span className="text-xs font-semibold text-[#0284C7]">
                {CLINIC_INFO.title[lang]}
              </span>
            </div>
            <div className="pt-2 flex items-center gap-4 text-sm font-mono-tabular font-semibold">
              <a
                href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                className="text-[#0284C7] hover:text-[#14B8A6] transition-colors"
              >
                {CLINIC_INFO.phones[0]}
              </a>
              <span className="text-[#BAE6FD]">•</span>
              <a
                href={`tel:${CLINIC_INFO.phoneClean[1]}`}
                className="text-[#0284C7] hover:text-[#14B8A6] transition-colors"
              >
                {CLINIC_INFO.phones[1]}
              </a>
            </div>
          </div>

          {/* Col 2: Location */}
          <div>
            <h3 className="text-xs font-bold text-[#0284C7] uppercase tracking-widest mb-5">
              {content.locationHeading}
            </h3>
            <address className="not-italic text-sm text-[#3B5B76] leading-relaxed space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[#0EA5E9] shrink-0" />
                <span className="font-medium text-[#0F2942]">{CLINIC_INFO.address[lang]}</span>
              </div>
              <div className="ps-7 text-xs text-[#64829A]">
                {CLINIC_INFO.neighborhood[lang]}
              </div>
            </address>
          </div>

          {/* Col 3: Hours */}
          <div>
            <h3 className="text-xs font-bold text-[#0284C7] uppercase tracking-widest mb-5">
              {content.hoursHeading}
            </h3>
            <div className="space-y-3 text-sm text-[#3B5B76]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-[#14B8A6] shrink-0" />
                <div>
                  <p className="text-[#0F2942] font-semibold">{CLINIC_INFO.hours[lang]}</p>
                  <p className="text-xs text-[#64829A] mt-1">
                    {CLINIC_INFO.sundayHours[lang]}
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#BAE6FD] text-xs font-medium text-[#0284C7]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                {content.emergencyNote}
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Direct Links */}
          <div>
            <h3 className="text-xs font-bold text-[#0284C7] uppercase tracking-widest mb-5">
              {content.contactHeading}
            </h3>
            <div className="space-y-3 text-sm text-[#3B5B76]">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <a
                  href={`mailto:${CLINIC_INFO.email[lang]}`}
                  className="text-[#0F2942] hover:text-[#0284C7] transition-colors font-medium"
                >
                  {CLINIC_INFO.email[lang]}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <a
                  href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                  className="font-mono-tabular text-[#0F2942] hover:text-[#0284C7] transition-colors font-semibold"
                >
                  {CLINIC_INFO.phones[0]}
                </a>
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                {navLinks.map((item) => (
                  <Link
                    key={item.key}
                    to={item.href}
                    className="text-xs font-semibold text-[#0284C7] hover:text-[#14B8A6] underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-[#BAE6FD]/70 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#64829A]">{content.rights}</p>
          <div className="flex items-center gap-5 text-xs font-medium text-[#3B5B76]">
            {navLinks.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className={`hover:text-[#0284C7] transition-colors ${
                  item.key === 'privacy' ? 'font-semibold text-[#0EA5E9]' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
