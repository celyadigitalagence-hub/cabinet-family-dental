import React from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Award,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Phone,
  Calendar,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  CLINIC_INFO,
  type LanguageCode,
} from '../lib/clinicData';

interface AboutProps {
  lang: LanguageCode;
  onOpenBooking: (serviceId?: string) => void;
}

export const About: React.FC<AboutProps> = ({ lang, onOpenBooking }) => {
  const content = ABOUT_CONTENT[lang];

  return (
    <div className="py-12 sm:py-16 space-y-16">
      {/* Top Section: Editorial Introduction & Doctor Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0F9FF] border border-[#D8EEF8] text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-3">
            {CLINIC_INFO.doctor[lang]} • Fès
          </span>
          <h1 className="font-display-serif text-3xl sm:text-5xl text-[#0F2942] mb-4">
            {content.title}
          </h1>
          <p className="text-base sm:text-lg text-[#3B5B76] leading-relaxed">
            {content.intro}
          </p>
        </div>

        {/* Doctor Credentials Card & Commitment Split */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#D8EEF8] bg-gradient-to-br from-[#F0F9FF] via-white to-[#ECFEFF] p-8 shadow-md space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#14B8A6] flex items-center justify-center text-white shadow-sm">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#D8EEF8] text-xs font-bold text-[#0EA5E9]">
                  Cabinet Family Dental • Fès
                </span>
                <h2 className="text-2xl font-bold text-[#0F2942]">
                  {CLINIC_INFO.doctor[lang]}
                </h2>
                <p className="text-[#0EA5E9] font-semibold text-sm">
                  {CLINIC_INFO.title[lang]}
                </p>
                <p className="text-xs text-[#3B5B76] leading-relaxed pt-1">
                  {CLINIC_INFO.credentials[lang]}
                </p>
              </div>
              <div className="pt-4 border-t border-[#D8EEF8] space-y-2.5 text-xs text-[#3B5B76]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0" />
                  <span>{CLINIC_INFO.address[lang]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <span>{CLINIC_INFO.hours[lang]}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              {content.subtitle}
            </span>
            <h3 className="font-display-serif text-3xl text-[#0F2942]">
              {content.commitmentsTitle}
            </h3>
            <p className="text-[#3B5B76] leading-relaxed text-base">
              {content.doctorBio}
            </p>

            <blockquote className="p-5 rounded-2xl bg-[#F0F9FF] border-s-4 border-[#0EA5E9] text-sm sm:text-base italic text-[#0F2942]">
              {content.philosophyQuote}
            </blockquote>

            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-3">
                <User className="w-5 h-5 text-[#0EA5E9] mt-0.5 shrink-0" />
                <span className="text-[#3B5B76] text-sm sm:text-base">
                  {content.commitments[0]}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#0EA5E9] mt-0.5 shrink-0" />
                <span className="text-[#3B5B76] text-sm sm:text-base">
                  {content.commitments[1]}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0EA5E9] mt-0.5 shrink-0" />
                <span className="text-[#3B5B76] text-sm sm:text-base">
                  {content.commitments[2]}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#14B8A6] mt-0.5 shrink-0" />
                <span className="text-[#3B5B76] text-sm sm:text-base">
                  {content.commitments[3]}
                </span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0EA5E9] text-white text-sm font-semibold hover:bg-[#0284C7] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#14B8A6]" />
                <span>
                  {lang === 'fr'
                    ? 'Prendre Rendez-vous avec le Dr. Yassine'
                    : lang === 'ar'
                    ? 'احجز موعدًا مع د. ياسين'
                    : 'Book a Visit with Dr. Yassine'}
                </span>
              </button>
              <a
                href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#D8EEF8] bg-white text-sm font-mono-tabular font-semibold text-[#0F2942] hover:border-[#0EA5E9]"
              >
                <Phone className="w-4 h-4 text-[#0EA5E9]" />
                <span>{CLINIC_INFO.phones[0]}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid md:grid-cols-3 gap-6 text-center">
          {content.stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.02 }}
              className="p-7 rounded-2xl border border-[#D8EEF8] bg-white shadow-xs"
            >
              <div className="text-4xl font-mono-tabular font-bold text-[#0EA5E9] mb-1">
                {stat.value}
              </div>
              <div className="text-base font-bold text-[#0F2942]">{stat.label}</div>
              <div className="text-xs text-[#64829A] mt-1">{stat.note}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sterilization & Hygiene Protocol Section */}
      <section className="py-16 bg-[#F0F9FF] border-y border-[#D8EEF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D8EEF8] text-xs font-bold text-[#0EA5E9]">
                <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
                Class-B Autoclave Standard
              </span>
              <h2 className="font-display-serif text-3xl text-[#0F2942]">
                {content.sterilizationTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#3B5B76] leading-relaxed">
                {content.sterilizationDesc}
              </p>
              <div className="rounded-2xl overflow-hidden border border-[#D8EEF8] shadow-md">
                <img
                  src="/images/sterilization-tech.jpg"
                  alt="Sterile dental instruments at Cabinet Family Dental"
                  className="w-full h-56 object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {content.sterilizationSteps.map((step) => (
                <div
                  key={step.code}
                  className="p-6 rounded-2xl bg-white border border-[#D8EEF8] space-y-2.5"
                >
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#F0F9FF] font-mono-tabular text-xs font-bold text-[#0EA5E9]">
                    STAGE {step.code}
                  </span>
                  <h3 className="text-base font-bold text-[#0F2942]">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#3B5B76] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
