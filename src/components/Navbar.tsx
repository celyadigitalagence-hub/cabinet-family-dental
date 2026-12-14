import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Clock, Menu, X, Calendar, ShieldCheck } from 'lucide-react';
import {
  CLINIC_INFO,
  LANGUAGES,
  NAV_LINKS,
  type LanguageCode,
} from '../lib/clinicData';
import { ToothCrestIcon } from './DentalIcons';

interface NavbarProps {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  onOpenBooking: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  onOpenBooking,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navItems = NAV_LINKS[lang];

  const bookBtnText =
    lang === 'fr'
      ? 'RDV WhatsApp'
      : lang === 'ar'
      ? 'احجز موعدًا WhatsApp'
      : 'Book WhatsApp';

  const whatsappDirectUrl = `https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً د. سعيد محمد ياسين (Cabinet Family Dental فاس)، أود حجز موعد في العيادة.'
      : 'Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite prendre rendez-vous.'
  )}`;

  const statusText =
    lang === 'fr'
      ? "Horaires d'ouverture • 9h00-13h00 / 15h00-18h00     Samedi  9h00-13h00"
      : lang === 'ar'
      ? "أوقات العمل • 9h00-13h00 / 15h00-18h00     السبت  9h00-13h00"
      : "Horaires d'ouverture • 9h00-13h00 / 15h00-18h00     Samedi  9h00-13h00";

  return (
    <header className="sticky top-0 z-50 border-b border-[#D8EEF8] bg-[#F8FDFF]/90 backdrop-blur-md">
      {/* Subtle Top Clinical Info Bar */}
      <div className="hidden xl:block border-b border-[#D8EEF8]/70 bg-[#E0F2FE]/80 text-xs text-[#3B5B76]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0EA5E9]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              {statusText}
            </span>
            <span className="text-[#D8EEF8]">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
              {CLINIC_INFO.address[lang]}
            </span>
          </div>

          <div className="flex items-center gap-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 text-[#0F2942] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" />
              {CLINIC_INFO.doctor[lang]} — {CLINIC_INFO.title[lang]}
            </span>
            <span className="text-[#D8EEF8]">|</span>
            <a
              href={`tel:${CLINIC_INFO.phoneClean[1]}`}
              className="font-mono-tabular font-semibold text-[#0EA5E9] hover:text-[#14B8A6] transition-colors"
            >
              WhatsApp: {CLINIC_INFO.phones[1]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-11 h-11 rounded-xl bg-[#0EA5E9] flex items-center justify-center text-[#F8FDFF] shadow-md shadow-[#0EA5E9]/15 group-hover:bg-[#0284C7] transition-colors">
              <ToothCrestIcon className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-[#0F2942] leading-tight">
                Cabinet Family Dental
              </span>
              <span className="text-xs font-medium text-[#3B5B76] flex items-center gap-1.5">
                <span className="text-[#0EA5E9] font-semibold">
                  {CLINIC_INFO.doctor[lang]}
                </span>
                <span className="hidden sm:inline text-[#14B8A6]">•</span>
                <span className="hidden sm:inline">Fès</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.key}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`relative py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#0EA5E9]'
                      : 'text-[#3B5B76] hover:text-[#0EA5E9]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#14B8A6]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Cluster */}
          <div className="hidden lg:flex items-center gap-3.5">
            <a
              href={`tel:${CLINIC_INFO.phoneClean[0]}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#D8EEF8] bg-white text-sm font-semibold text-[#0F2942] hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-all"
            >
              <Phone className="w-4 h-4 text-[#0EA5E9]" />
              <span className="font-mono-tabular">{CLINIC_INFO.phones[0]}</span>
            </a>

            {/* Language Switcher */}
            <div
              className="flex items-center gap-0.5 rounded-xl border border-[#D8EEF8] bg-[#E0F2FE] p-1"
              role="group"
              aria-label="Language switcher"
            >
              {(['fr', 'ar'] as const).map((code) => {
                const cfg = LANGUAGES[code];
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      lang === code
                        ? 'bg-[#0EA5E9] text-white shadow-xs'
                        : 'text-[#3B5B76] hover:text-[#0F2942] hover:bg-white/60'
                    }`}
                  >
                    {cfg.label}
                  </button>
                );
              })}
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-semibold shadow-sm hover:bg-[#059669] transition-all cursor-pointer active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>{bookBtnText}</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${CLINIC_INFO.phoneClean[0]}`}
              className="p-2.5 rounded-xl border border-[#D8EEF8] bg-white text-[#0EA5E9]"
              aria-label="Call clinic"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2.5 rounded-xl border border-[#D8EEF8] bg-white text-[#0F2942] hover:bg-[#E0F2FE]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#D8EEF8] bg-[#F8FDFF] py-5 space-y-4">
            <div className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                    location.pathname === item.href
                      ? 'bg-[#F0F9FF] text-[#0EA5E9]'
                      : 'text-[#0F2942] hover:bg-[#E0F2FE]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-[#D8EEF8] space-y-2.5 px-2 text-sm text-[#3B5B76]">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0EA5E9]" />
                <a
                  href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                  className="font-mono-tabular font-semibold text-[#0F2942]"
                >
                  {CLINIC_INFO.phones[0]}
                </a>
                <span>/</span>
                <a
                  href={`tel:${CLINIC_INFO.phoneClean[1]}`}
                  className="font-mono-tabular font-semibold text-[#0EA5E9]"
                >
                  {CLINIC_INFO.phones[1]}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] mt-0.5 shrink-0" />
                <span>{CLINIC_INFO.address[lang]}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#0EA5E9]" />
                <span>{CLINIC_INFO.hours[lang]}</span>
              </div>
            </div>

            <div className="pt-2 px-2 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-center gap-1 rounded-xl border border-[#D8EEF8] bg-white p-1">
                {(['fr', 'ar'] as const).map((code) => {
                  const cfg = LANGUAGES[code];
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        lang === code
                          ? 'bg-[#0EA5E9] text-white'
                          : 'text-[#3B5B76] hover:bg-[#E0F2FE]'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  );
                })}
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-[#10B981] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4 text-white" />
                {bookBtnText}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
