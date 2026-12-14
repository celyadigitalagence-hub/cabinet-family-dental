import React from 'react';
import { Phone, Calendar, ShieldAlert, CheckCircle2 } from 'lucide-react';
import {
  CLINIC_INFO,
  SERVICES_DATA,
  type DentalServiceItem,
  type LanguageCode,
} from '../lib/clinicData';
import { ServiceCard } from '../components/ServiceCard';

interface ServicesPageProps {
  lang: LanguageCode;
  onOpenBooking: (serviceId?: string) => void;
  onSelectServiceDetail: (service: DentalServiceItem) => void;
}

export const Services: React.FC<ServicesPageProps> = ({
  lang,
  onOpenBooking,
  onSelectServiceDetail,
}) => {
  const services = SERVICES_DATA[lang];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#F0F9FF] border border-[#D8EEF8] text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-3">
          {CLINIC_INFO.doctor[lang]} • {CLINIC_INFO.title[lang]}
        </span>
        <h1 className="font-display-serif text-3xl sm:text-5xl text-[#0F2942] mb-4">
          {lang === 'fr'
            ? 'Nos Soins Dentaires & Spécialités'
            : lang === 'ar'
            ? 'خدماتنا الطبية وجراحة وتجميل الأسنان'
            : 'Our Dental Services'}
        </h1>
        <p className="text-[#3B5B76] leading-relaxed text-base sm:text-lg">
          {lang === 'fr'
            ? 'Des contrôles de routine à la dentisterie esthétique avancée, nous offrons des soins complets et indolores pour les patients de tous âges à Fès.'
            : lang === 'ar'
            ? 'من الفحوصات الدورية إلى تجميل الأسنان المتقدم وجراحة الفم، نقدم رعاية متكاملة لجميع الأعمار في فاس.'
            : 'From routine check-ups to advanced cosmetic dentistry, we provide comprehensive care for patients of all ages.'}
        </p>
      </div>

      {/* 6 Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            lang={lang}
            onSelectService={onSelectServiceDetail}
            onBookService={(id) => onOpenBooking(id)}
          />
        ))}
      </div>

      {/* Clinical Materials & Prosthetic Comparison Table */}
      <div className="rounded-3xl border border-[#D8EEF8] bg-white p-6 sm:p-10 shadow-xs">
        <div className="max-w-2xl mb-8">
          <h2 className="font-display-serif text-2xl sm:text-3xl text-[#0F2942]">
            {lang === 'fr'
              ? 'Matériaux Biocompatibles & Technologies du Cabinet'
              : lang === 'ar'
              ? 'المواد الحيوية والتقنيات المستخدمة في العيادة'
              : 'Biocompatible Materials & Clinical Standards'}
          </h2>
          <p className="text-sm text-[#3B5B76] mt-1">
            {lang === 'fr'
              ? 'Nous sélectionnons exclusivement des céramiques et matériaux certifiés pour la pérennité de votre sourire.'
              : lang === 'ar'
              ? 'نستخدم أجود أنواع السيراميك والزيركون المعتمدة عالمياً لضمان المتانة والجمال الطبيعي.'
              : 'We use certified ceramic and orthodontic systems engineered for long-term durability and natural aesthetics.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'E-Max® Lithium Disilicate',
              subtitle:
                lang === 'fr'
                  ? 'Facettes & Esthétique'
                  : lang === 'ar'
                  ? 'عدسات الفينير التجميلية'
                  : 'Veneers & Smile Design',
              detail:
                lang === 'fr'
                  ? 'Translucidité identique à l’émail naturel et résistance supérieure aux taches.'
                  : lang === 'ar'
                  ? 'شفافية تحاكي مينا الأسنان الطبيعية ومقاومة فائقة للتصبغات.'
                  : 'Natural enamel translucency with ultra-thin, minimally invasive tooth preparation.',
            },
            {
              title: 'Monolithic Zirconia',
              subtitle:
                lang === 'fr'
                  ? 'Couronnes & Bridges'
                  : lang === 'ar'
                  ? 'تيجان وجسور الأسنان'
                  : 'Crowns & Fixed Bridges',
              detail:
                lang === 'fr'
                  ? '100% sans métal, biocompatible avec la gencive et haute résistance masticatoire.'
                  : lang === 'ar'
                  ? 'خالية تماماً من المعادن، لطيفة على اللثة وشديدة التحمل أثناء المضغ.'
                  : '100% metal-free biocompatibility, zero dark gum lines, and exceptional strength.',
            },
            {
              title: 'Clear Aligner Therapy',
              subtitle:
                lang === 'fr'
                  ? 'Orthodontie Discrète'
                  : lang === 'ar'
                  ? 'التقويم الشفاف المتحرك'
                  : 'Discreet Orthodontics',
              detail:
                lang === 'fr'
                  ? 'Gouttières transparentes amovibles et bagues céramiques pour enfants et adultes.'
                  : lang === 'ar'
                  ? 'قوالب شفافة مريحة وحاصرات خزفية لتصحيح اصطفاف الأسنان.'
                  : 'Removable transparent aligners and low-friction braces for teens and adults.',
            },
            {
              title: 'Painless Local Anesthesia',
              subtitle:
                lang === 'fr'
                  ? 'Chirurgie & Extractions'
                  : lang === 'ar'
                  ? 'جراحة وخلع بدون ألم'
                  : 'Surgery & Extractions',
              detail:
                lang === 'fr'
                  ? 'Gel topique pré-anesthésiant et protocole doux adapté aux patients anxieux.'
                  : lang === 'ar'
                  ? 'جل مخدر سطحي وتقنيات تخدير حديثة تضمن راحة تامة للمريض.'
                  : 'Two-stage topical + slow-delivery local anesthesia for stress-free procedures.',
            },
          ].map((mat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#F8FDFF] border border-[#D8EEF8] space-y-2"
            >
              <span className="text-xs font-bold text-[#14B8A6] uppercase tracking-wider">
                {mat.subtitle}
              </span>
              <h3 className="text-base font-bold text-[#0F2942] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                {mat.title}
              </h3>
              <p className="text-xs text-[#3B5B76] leading-relaxed">{mat.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Urgent Dental Care Banner */}
      <div className="rounded-3xl border border-[#BAE6FD] bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#CCFBF1]/60 p-8 md:p-12 text-center text-[#0F2942] space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#14B8A6]/20 border border-[#14B8A6]/40 flex items-center justify-center text-[#14B8A6] mx-auto">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="font-display-serif text-3xl font-bold">
          {lang === 'fr'
            ? 'Besoin d’un soin dentaire en urgence ?'
            : lang === 'ar'
            ? 'هل تحتاج إلى رعاية أسنان طارئة؟'
            : 'Need urgent dental care?'}
        </h2>
        <p className="text-[#3B5B76] max-w-xl mx-auto">
          {lang === 'fr'
            ? 'Nous réservons des créneaux quotidiens pour les douleurs dentaires aiguës, rages de dents et traumatismes à Fès.'
            : lang === 'ar'
            ? 'نوفر مواعيد يومية للحالات المستعجلة وآلام الأسنان الحادة في عيادتنا بفاس.'
            : 'We offer emergency appointments for dental pain and trauma.'}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={`tel:${CLINIC_INFO.phoneClean[0]}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0EA5E9] text-white font-mono-tabular font-semibold hover:bg-[#0284C7] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#14B8A6]" />
            {CLINIC_INFO.phones[0]}
          </a>
          <a
            href={`tel:${CLINIC_INFO.phoneClean[1]}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#BAE6FD] bg-white text-[#0284C7] font-mono-tabular font-semibold hover:bg-[#F0F9FF] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#14B8A6]" />
            {CLINIC_INFO.phones[1]}
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking('surgery')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#14B8A6] text-white font-semibold hover:bg-[#0D9488] transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>
              {lang === 'fr' ? 'Urgence en ligne' : lang === 'ar' ? 'حجز موعد مستعجل' : 'Book Urgent Slot'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
