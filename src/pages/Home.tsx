import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle2,
} from 'lucide-react';
import {
  CLINIC_INFO,
  SERVICES_DATA,
  ABOUT_CONTENT,
  TESTIMONIALS,
  type DentalServiceItem,
  type LanguageCode,
} from '../lib/clinicData';
import { ServiceCard } from '../components/ServiceCard';
import { SmileAdvisor } from '../components/SmileAdvisor';
import { Clinic2026Features } from '../components/Clinic2026Features';
import { AppointmentForm } from '../components/AppointmentForm';

interface HomeProps {
  lang: LanguageCode;
  onOpenBooking: (serviceId?: string, note?: string) => void;
  onSelectServiceDetail: (service: DentalServiceItem) => void;
}

export const Home: React.FC<HomeProps> = ({
  lang,
  onOpenBooking,
  onSelectServiceDetail,
}) => {
  const services = SERVICES_DATA[lang];
  const about = ABOUT_CONTENT[lang];
  const [activeCategory, setActiveCategory] = useState<'all' | 'surgery' | 'aesthetic' | 'family'>('all');
  const [heroImageTab, setHeroImageTab] = useState<'family' | 'clinic' | 'aesthetic'>('family');

  const filteredServices =
    activeCategory === 'all'
      ? services
      : services.filter((s) => s.category === activeCategory);

  const heroImages = {
    family: {
      src: '/images/family-dental-bg.png',
      alt: 'Cabinet Family Dental Fès - Soins dentaires pour toute la famille',
      caption:
        lang === 'ar'
          ? 'Cabinet Family Dental • رعاية أسنان متكاملة ومريحة لجميع أفراد العائلة'
          : 'Cabinet Family Dental • Soins dentaires doux pour toute la famille à Fès',
    },
    clinic: {
      src: '/images/hero-clinic.jpg',
      alt: 'Modern dental clinic interior in zouagha Haut, Fes',
      caption:
        lang === 'fr'
          ? 'Plateau Technique Moderne • Stérilisation Autoclave Classe B'
          : lang === 'ar'
          ? 'تجهيزات طبية حديثة • تعقيم أوروبي متكامل'
          : 'Modern Clinical Suite • Class-B Autoclave Sterilization',
    },
    aesthetic: {
      src: '/images/prosthetics-care.jpg',
      alt: 'VITA ceramic veneers and aesthetic shade matching',
      caption:
        lang === 'fr'
          ? 'Facettes E-Max, Couronnes Zircone & Blanchiment Clinique'
          : lang === 'ar'
          ? 'عدسات السيراميك E-Max وتيجان الزيركون وتبييض الأسنان'
          : 'E-Max Ceramic Veneers, Zirconia Crowns & Clinical Whitening',
    },
  };

  return (
    <div className="space-y-4">
      {/* 1. ASYMMETRIC MEDITERRANEAN CLINICAL HERO WITH FAMILY DENTAL BACKGROUND IMAGE */}
      <section className="relative overflow-hidden border-b border-[#D8EEF8] pt-8 pb-16 sm:py-16 lg:py-20">
        {/* Full-Bleed Family Dental Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/family-dental-bg.png"
            alt="Family Dental Fès background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8FDFF]/85 via-[#F0F9FF]/75 to-[#E0F2FE]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8FDFF]/95 via-transparent to-[#F8FDFF]/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Columns: Editorial Proposition & Actions over Family Dental Photo Backdrop */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/95 shadow-2xl shadow-[#0EA5E9]/15 p-6 sm:p-9"
            >
              {/* Family Dental Background Image Directly Under the Text */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/images/family-dental-bg.png"
                  alt="Family Dental"
                  className="w-full h-full object-cover object-right-top opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/84 to-[#F0F9FF]/72 backdrop-blur-[1px]" />
              </div>

              <div className="relative z-10 space-y-6">
              {/* Location & Specialty Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8EEF8] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                <strong className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                  Cabinet Family Dental • Fès
                </strong>
                <span className="text-[#D8EEF8]">•</span>
                <span className="text-xs font-semibold text-[#3B5B76]">
                  Dr. Said Mohammed Yassine
                </span>
              </div>

              {/* Main Display Headline */}
              <h1 className="font-display-serif text-4xl sm:text-5xl lg:text-[3.5rem] text-[#0F2942] leading-[1.12] tracking-tight">
                {lang === 'ar' ? (
                  <>
                    ابتسامتكم،{' '}
                    <em className="text-[#0EA5E9] not-italic">عنايتنا والتزامنا.</em>
                  </>
                ) : (
                  <>
                    Votre sourire,{' '}
                    <em className="text-[#0EA5E9] italic">
                      notre soin et notre engagement.
                    </em>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <div className="space-y-3 max-w-2xl">
                <p className="text-base sm:text-lg text-[#3B5B76] leading-relaxed">
                  {lang === 'ar' ? (
                    <>
                      في <strong className="font-bold text-[#0F2942]">Cabinet Family Dental</strong> بفاس، نضع صحة وراحة عائلتكم في قلب اهتمامنا. تحت إشراف الدكتور سعيد محمد ياسين، نقدم رعاية حديثة تشمل جراحة الفم، تجميل الابتسامة، التركيبات الثابتة، تقويم الأسنان وعلاج الأطفال، في أجواء مريحة ومرحّبة.
                    </>
                  ) : (
                    <>
                      Au <strong className="font-bold text-[#0F2942]">Cabinet Family Dental</strong> à Fès, nous plaçons la santé et le confort de votre famille au cœur de nos priorités. Sous la direction du Dr. Said Mohammed Yassine, nous offrons des soins modernes incluant la chirurgie orale, l’esthétique du sourire, les prothèses fixes, l’orthodontie et les soins pour enfants, dans une atmosphère accueillante et apaisante.
                    </>
                  )}
                </p>
                <p className="text-base sm:text-lg font-bold text-[#0EA5E9]">
                  {lang === 'ar'
                    ? 'ابتسامة صحية تبدأ من هنا.'
                    : 'Un sourire sain commence ici.'}
                </p>
              </div>

              {/* Primary CTA Cluster */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${encodeURIComponent(
                    lang === 'ar'
                      ? 'مرحباً د. سعيد محمد ياسين (Cabinet Family Dental فاس)، أود حجز موعد في العيادة.'
                      : 'Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite prendre rendez-vous.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-base shadow-lg shadow-[#10B981]/25 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Calendar className="w-5 h-5 text-white" />
                  <span>
                    {lang === 'fr'
                      ? 'Prendre RDV WhatsApp'
                      : 'احجز موعدًا WhatsApp'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-semibold text-base shadow-md shadow-[#0EA5E9]/20 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>
                    {lang === 'fr'
                      ? 'Formulaire de RDV'
                      : 'استمارة الحجز'}
                  </span>
                </button>

                <a
                  href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl border border-[#D8EEF8] bg-white hover:border-[#0EA5E9] text-[#0F2942] font-semibold text-base transition-all"
                >
                  <Phone className="w-4 h-4 text-[#0EA5E9]" />
                  <span className="font-mono-tabular">{CLINIC_INFO.phones[0]}</span>
                </a>
              </div>

              {/* Key Clinic Facts Strip */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#D8EEF8]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64829A]">
                      {lang === 'fr' ? 'Adresse à Fès' : lang === 'ar' ? 'العنوان في فاس' : 'Fes Location'}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                      {CLINIC_INFO.address[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64829A]">
                      {lang === 'fr' ? 'Horaires d’ouverture' : lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                      {CLINIC_INFO.hours[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64829A]">
                      {lang === 'fr' ? 'Urgences Dentaires' : lang === 'ar' ? 'طوارئ الأسنان' : 'Emergency Care'}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                      {lang === 'fr'
                        ? 'Prise en charge le jour même'
                        : lang === 'ar'
                        ? 'استقبال فوري في نفس اليوم'
                        : 'Same-day pain relief'}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </motion.div>

            {/* Right 5 Columns: Interactive Architectural Portrait & Clinic Frame */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl bg-white p-3 sm:p-4 border border-[#D8EEF8] shadow-xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/3.4] bg-[#F0F9FF]">
                  <img
                    src={heroImages[heroImageTab].src}
                    alt={heroImages[heroImageTab].alt}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0284C7]/60 via-[#0284C7]/10 to-transparent" />

                  {/* Top Verified Badge */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#0EA5E9] shadow-xs">
                      {CLINIC_INFO.doctor[lang]}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0EA5E9]/90 text-white text-[11px] font-mono-tabular font-semibold">
                      zouagha Haut, Fès
                    </span>
                  </div>

                  {/* Bottom Floating Caption */}
                  <div className="absolute bottom-3.5 inset-x-3.5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#D8EEF8] shadow-md">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                      {CLINIC_INFO.title[lang]}
                    </p>
                    <p className="text-sm font-bold text-[#0F2942] mt-0.5">
                      {heroImages[heroImageTab].caption}
                    </p>
                  </div>
                </div>

                {/* Interactive Image Switcher Tabs */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {(
                    [
                      {
                        id: 'family',
                        label:
                          lang === 'ar' ? 'Family Dental' : 'Family Dental',
                      },
                      {
                        id: 'clinic',
                        label:
                          lang === 'fr'
                            ? 'Le Cabinet'
                            : lang === 'ar'
                            ? 'العيادة'
                            : 'Clinic Suite',
                      },
                      {
                        id: 'aesthetic',
                        label:
                          lang === 'fr'
                            ? 'Esthétique'
                            : lang === 'ar'
                            ? 'تجميل الأسنان'
                            : 'Smile Design',
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setHeroImageTab(tab.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        heroImageTab === tab.id
                          ? 'bg-gradient-to-br from-[#0EA5E9] to-[#14B8A6] text-white shadow-xs'
                          : 'bg-[#F8FDFF] text-[#3B5B76] hover:bg-[#E0F2FE]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE CABINET FAMILY DENTAL & DR. YASSINE EDITORIAL */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F9FF] text-[#0EA5E9] text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-[#14B8A6]" />
              {lang === 'fr'
                ? 'Excellence Clinique & Approche Humaine'
                : lang === 'ar'
                ? 'تميز سريري وعناية إنسانية'
                : 'Clinical Excellence & Patient Comfort'}
            </span>

            <h2 className="font-display-serif text-3xl sm:text-4xl text-[#0F2942]">
              {lang === 'fr'
                ? 'Pourquoi Choisir le Cabinet Family Dental ?'
                : lang === 'ar'
                ? 'لماذا تختار عيادة فاميلي دنتال؟'
                : 'Why Choose Cabinet Family Dental?'}
            </h2>

            <p className="text-[#3B5B76] leading-relaxed text-base">
              {lang === 'fr'
                ? 'Cabinet dentaire moderne à Fès dirigé par le Dr. Said Mohammed Yassine, offrant une prise en charge globale en chirurgie dentaire, dentisterie esthétique, prothèses et orthodontie pour les patients de tous âges.'
                : lang === 'ar'
                ? 'عيادة أسنان حديثة في فاس بإدارة الدكتور سعيد محمد ياسين، تقدم رعاية شاملة في جراحة الأسنان وتجميل الابتسامة وتقويم الأسنان للمرضى من جميع الأعمار.'
                : 'Modern dental clinic in Fes led by Dr. Said Mohammed Yassine, offering comprehensive dental surgery, cosmetic dentistry, and orthodontic care for patients of all ages.'}
            </p>

            <ul className="grid sm:grid-cols-2 gap-3.5 pt-1">
              {[
                lang === 'fr'
                  ? 'Chirurgien-dentiste expérimenté'
                  : lang === 'ar'
                  ? 'جراح أسنان ذو خبرة واسعة'
                  : 'Experienced dental surgeon',
                lang === 'fr'
                  ? 'Équipement moderne & anesthésie douce'
                  : lang === 'ar'
                  ? 'معدات حديثة وتخدير بدون ألم'
                  : 'Modern equipment & anesthesia',
                lang === 'fr'
                  ? 'Soins adaptés à toute la famille'
                  : lang === 'ar'
                  ? 'رعاية مريحة لجميع أفراد الأسرة'
                  : 'Family-friendly care',
                lang === 'fr'
                  ? 'Emplacement pratique à zouagha Haut, Fès'
                  : lang === 'ar'
                  ? 'موقع متميز في زيوغة العليا، فاس'
                  : 'Convenient location in zouagha Haut, Fes',
              ].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#D8EEF8]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#F0F9FF] text-[#0EA5E9] flex items-center justify-center text-xs font-bold shrink-0">
                    ✓
                  </span>
                  <span className="text-sm font-semibold text-[#0F2942]">{point}</span>
                </li>
              ))}
            </ul>

            {/* Clinic Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-3">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-[#E0F2FE]/70 border border-[#D8EEF8] text-center"
                >
                  <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0EA5E9]">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-[#0F2942] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dual Visual Collage */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#D8EEF8] shadow-md h-64">
                <img
                  src="/images/clinic-interior.jpg"
                  alt="Modern dental clinic interior"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0284C7]/65 via-transparent to-transparent flex items-end p-5">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {lang === 'ar' ? 'رعاية أسنان متخصصة' : 'Soins Dentaires Experts'}
                    </h3>
                    <p className="text-xs text-white/85">
                      {lang === 'ar'
                        ? 'طب أسنان حديث ومريح لجميع أفراد الأسرة'
                        : 'Dentisterie moderne et confortable pour toute la famille'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#E0F2FE] to-[#CCFBF1]/70 border border-[#BAE6FD] text-[#0F2942] space-y-2">
                <p className="text-xs uppercase tracking-wider text-[#0284C7] font-bold">
                  {lang === 'fr' ? 'Stérilisation Certifiée' : lang === 'ar' ? 'تعقيم معتمد' : 'Certified Hygiene'}
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  {lang === 'fr'
                    ? 'Autoclave Européen Classe B & sachets stériles individuels ouverts devant chaque patient.'
                    : lang === 'ar'
                    ? 'تعقيم بالبخار أوتوكلاف الفئة B وأكياس معقمة تُفتح أمام كل مريض.'
                    : 'European Class-B Autoclave & individually sealed sterile pouches opened chairside.'}
                </p>
              </div>
            </div>

            <div className="space-y-4 sm:pt-6">
              <div className="p-5 rounded-2xl bg-white border border-[#D8EEF8] space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                  {CLINIC_INFO.doctor[lang]}
                </p>
                <p className="text-xs text-[#3B5B76] italic leading-relaxed">
                  {about.philosophyQuote}
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0EA5E9] hover:text-[#14B8A6] pt-1"
                >
                  <span>
                    {lang === 'fr'
                      ? 'Découvrir le cabinet'
                      : lang === 'ar'
                      ? 'تعرف على العيادة'
                      : 'Learn more about Dr. Yassine'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-[#D8EEF8] shadow-md h-64">
                <img
                  src="/images/family-care.jpg"
                  alt="Consultation with patient at Cabinet Family Dental"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0284C7]/60 via-transparent to-transparent flex items-end p-5">
                  <p className="text-xs font-semibold text-white">
                    {lang === 'fr'
                      ? 'Écoute attentive & plan de traitement transparent'
                      : lang === 'ar'
                      ? 'استماع دقيق وخطة علاج واضحة'
                      : 'Transparent consultation & patient-first care'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES — 6-PILLAR CLINICAL MATRIX */}
      <section className="py-16 sm:py-20 bg-[#E0F2FE]/60 border-t border-[#D8EEF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D8EEF8] text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
                {CLINIC_INFO.title[lang]}
              </span>
              <h2 className="font-display-serif text-3xl sm:text-4xl text-[#0F2942]">
                {lang === 'fr'
                  ? 'Nos Soins Dentaires Spécialisés'
                  : lang === 'ar'
                  ? 'خدماتنا الطبية والتجميلية المتكاملة'
                  : 'Our Services'}
              </h2>
              <p className="text-[#3B5B76] mt-1">
                {lang === 'fr'
                  ? 'Des traitements dentaires complets adaptés à chaque besoin de votre famille à Fès.'
                  : lang === 'ar'
                  ? 'علاجات أسنان شاملة لكل احتياجات عائلتك في فاس.'
                  : 'Comprehensive dental treatments for every need'}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  {
                    id: 'all',
                    label:
                      lang === 'fr' ? 'Tous les soins (6)' : lang === 'ar' ? 'جميع الخدمات (6)' : 'All Services (6)',
                  },
                  {
                    id: 'surgery',
                    label:
                      lang === 'fr'
                        ? 'Chirurgie & Prothèse'
                        : lang === 'ar'
                        ? 'الجراحة والتركيبات'
                        : 'Surgery & Prosthetics',
                  },
                  {
                    id: 'aesthetic',
                    label:
                      lang === 'fr'
                        ? 'Esthétique du Sourire'
                        : lang === 'ar'
                        ? 'تجميل الابتسامة'
                        : 'Cosmetic Dentistry',
                  },
                  {
                    id: 'family',
                    label:
                      lang === 'fr'
                        ? 'Famille & Orthodontie'
                        : lang === 'ar'
                        ? 'العائلة والتقويم'
                        : 'Family & Orthodontics',
                  },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-br from-[#0EA5E9] to-[#14B8A6] text-white shadow-xs'
                      : 'bg-white border border-[#D8EEF8] text-[#3B5B76] hover:text-[#0F2942]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                lang={lang}
                onSelectService={onSelectServiceDetail}
                onBookService={(id) => onOpenBooking(id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE CLINICAL ADVISOR & SHADE SIMULATOR */}
      <SmileAdvisor
        lang={lang}
        onSelectRecommendation={(serviceId, note) => onOpenBooking(serviceId, note)}
      />

      {/* 4B. 2026 PATIENT-MAGNET FEATURES & INTERACTIVE BEFORE/AFTER REVEAL */}
      <Clinic2026Features lang={lang} />

      {/* 5. PATIENT TESTIMONIALS FROM FES FAMILIES */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F9FF] text-[#0EA5E9] text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 text-[#14B8A6] fill-[#14B8A6]" />
            {lang === 'fr'
              ? 'Avis de nos Patients à Fès'
              : lang === 'ar'
              ? 'آراء مرضانا في فاس'
              : 'Trusted by Families in Fes'}
          </span>
          <h2 className="font-display-serif text-3xl sm:text-4xl text-[#0F2942]">
            {lang === 'fr'
              ? 'Plus de 2 000 Sourires Accompagnés avec Douceur'
              : lang === 'ar'
              ? 'أكثر من 2,000 مريض يثقون برعايتنا'
              : 'Over 2,000 Smiles Cared For with Precision'}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="card-atelier rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#14B8A6]">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#14B8A6]" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#0EA5E9] bg-[#F0F9FF] px-2.5 py-1 rounded-full">
                    {item.service[lang]}
                  </span>
                </div>
                <p className="text-sm text-[#3B5B76] leading-relaxed italic">
                  “{item.quote[lang]}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8EEF8]/70 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#0F2942]">{item.name}</p>
                  <p className="text-xs text-[#64829A]">{item.neighborhood}</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. READY FOR A HEALTHIER SMILE CTA & DIRECT APPOINTMENT HUB */}
      <section className="py-12 sm:py-16 bg-[#E0F2FE]/70 border-t border-[#D8EEF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Banner Card */}
          <div className="rounded-3xl border border-[#D8EEF8] bg-white p-6 sm:p-10 shadow-sm">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 relative">
                <img
                  src="/images/smile.jpg"
                  alt="Healthy smile"
                  className="w-full h-56 object-cover rounded-2xl shadow-md"
                  loading="lazy"
                />
              </div>

              <div className="md:col-span-5 space-y-3">
                <h2 className="font-display-serif text-3xl font-bold text-[#0F2942]">
                  {lang === 'fr'
                    ? 'Prêt pour un sourire plus sain et éclatant ?'
                    : lang === 'ar'
                    ? 'هل أنت مستعد لابتسامة صحية ومشرقة؟'
                    : 'Ready for a healthier smile?'}
                </h2>
                <p className="text-sm sm:text-base text-[#3B5B76] leading-relaxed">
                  {lang === 'fr'
                    ? 'Prenez rendez-vous au Cabinet Family Dental à Fès. Le Dr. Said Mohammed Yassine et son équipe sont à votre écoute du lundi au samedi.'
                    : lang === 'ar'
                    ? 'احجز موعدك في عيادة فاميلي دنتال بفاس. نحن هنا لمساعدتك في الحصول على صحة فم مثالية وابتسامة واثقة.'
                    : 'Book your appointment at Cabinet Family Dental in Fes. We are here to help you achieve optimal oral health and a confident smile.'}
                </p>
                <div className="flex flex-wrap gap-4 text-sm font-mono-tabular font-semibold text-[#0EA5E9]">
                  <span>{CLINIC_INFO.phones[0]}</span>
                  <span>•</span>
                  <span>{CLINIC_INFO.phones[1]}</span>
                </div>
              </div>

              <div className="md:col-span-3 flex md:justify-end">
                <a
                  href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-br from-[#0EA5E9] to-[#14B8A6] text-white font-semibold rounded-xl shadow-lg shadow-[#0EA5E9]/20 hover:bg-[#0284C7] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#14B8A6]" />
                  <span>
                    {lang === 'fr'
                      ? 'Appeler Maintenant'
                      : lang === 'ar'
                      ? 'اتصل الآن'
                      : 'Call Now'}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Inline Appointment & zouagha Haut Location Split */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#D8EEF8] p-6 sm:p-8 shadow-xs">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#0F2942]">
                  {lang === 'fr'
                    ? 'Demande de Rendez-vous Rapide'
                    : lang === 'ar'
                    ? 'طلب حجز موعد سريع'
                    : 'Quick Appointment Request'}
                </h3>
                <p className="text-sm text-[#3B5B76] mt-1">
                  {lang === 'fr'
                    ? 'Choisissez votre créneau préféré au cabinet (zouagha Haut, Fès).'
                    : lang === 'ar'
                    ? 'اختر الموعد المناسب لك في عيادتنا بزيوغة العليا، فاس.'
                    : 'Select your preferred service and time window at our Fes clinic.'}
                </p>
              </div>
              <AppointmentForm lang={lang} />
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#D8EEF8] p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                  {CLINIC_INFO.neighborhood[lang]}
                </span>
                <h3 className="text-xl font-bold text-[#0F2942] mt-1">
                  {lang === 'fr'
                    ? 'Accès & Coordonnées du Cabinet'
                    : lang === 'ar'
                    ? 'موقع العيادة ومعلومات الاتصال'
                    : 'Clinic Location & Direct Contact'}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-2xl bg-[#F8FDFF] border border-[#D8EEF8] flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0F2942]">
                      {lang === 'fr' ? 'Adresse Exacte' : lang === 'ar' ? 'العنوان الكامل' : 'Clinic Address'}
                    </p>
                    <p className="text-[#3B5B76] mt-0.5">{CLINIC_INFO.address[lang]}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FDFF] border border-[#D8EEF8] flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0F2942]">
                      {lang === 'fr' ? 'Horaires d’Ouverture' : lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
                    </p>
                    <p className="text-[#3B5B76] mt-0.5">{CLINIC_INFO.hours[lang]}</p>
                    <p className="text-xs text-[#64829A] mt-0.5">
                      {CLINIC_INFO.sundayHours[lang]}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FDFF] border border-[#D8EEF8] flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0F2942]">
                      {lang === 'fr' ? 'Lignes Directes' : lang === 'ar' ? 'أرقام الهاتف' : 'Direct Phone Lines'}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-1 font-mono-tabular font-semibold text-[#0EA5E9]">
                      <a href={`tel:${CLINIC_INFO.phoneClean[0]}`} className="hover:underline">
                        {CLINIC_INFO.phones[0]}
                      </a>
                      <span>•</span>
                      <a href={`tel:${CLINIC_INFO.phoneClean[1]}`} className="hover:underline">
                        {CLINIC_INFO.phones[1]}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Google Maps Localisation Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-[#BAE6FD] shadow-sm bg-[#E0F2FE]">
                <iframe
                  title="Google Maps - Cabinet Family Dental Zouagha Haut Fès"
                  src="https://maps.google.com/maps?q=Zouagha%20Haut%2C%20Fes%2C%20Morocco&t=m&z=15&output=embed&iwloc=near"
                  className="w-full h-56 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-3 bg-white/95 backdrop-blur-xs border-t border-[#D8EEF8] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse shrink-0" />
                    <span>1er étage, App 2, N° 56,zouagha Haut, Fès</span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Zouagha+Haut+Fes+Morocco"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-[#0EA5E9] text-white text-[11px] font-semibold hover:bg-[#0284C7] shrink-0"
                  >
                    Google Maps
                  </a>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Zouagha+Haut+Fes+Morocco"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl border border-[#D8EEF8] bg-[#F8FDFF] hover:bg-[#F0F9FF] text-xs sm:text-sm font-semibold text-[#0EA5E9] flex items-center justify-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#14B8A6]" />
                <span>
                  {lang === 'fr'
                    ? 'Ouvrir 1er étage, App 2, N° 56,zouagha Haut, Fès dans Google Maps'
                    : 'افتح موقع العيادة في خرائط Google Maps (فاس)'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
