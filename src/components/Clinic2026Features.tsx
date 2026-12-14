import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  FileCheck2,
  Zap,
  HeartHandshake,
  SlidersHorizontal,
  Calendar,
} from 'lucide-react';
import { CLINIC_INFO, type LanguageCode } from '../lib/clinicData';

interface Clinic2026FeaturesProps {
  lang: LanguageCode;
}

const FEATURES_2026 = {
  fr: [
    {
      badge: 'Standard 2026',
      title: 'Dossiers CNOPS, CNSS & Assurances',
      desc: 'Accompagnement complet et préparation rapide de vos feuilles de soins et devis pour un remboursement optimal.',
      icon: FileCheck2,
    },
    {
      badge: 'Confort Absolu',
      title: 'Protocole 100% Sans Douleur',
      desc: 'Gel pré-anesthésiant et anesthésie locale douce assistée pour zéro stress chez l’adulte comme chez l’enfant.',
      icon: HeartHandshake,
    },
    {
      badge: 'Digital 4K 3D',
      title: 'Simulation du Sourire Avant Soin',
      desc: 'Visualisez votre future teinte E-Max ou blanchiment LED en 4K 3D PRO avant même de commencer le traitement.',
      icon: Sparkles,
    },
    {
      badge: 'Réponse < 5 min',
      title: 'Confirmation Instantanée WhatsApp',
      desc: 'Réservation directe en un clic sur WhatsApp sans attente téléphonique et prise en charge des urgences le jour même.',
      icon: Zap,
    },
  ],
  ar: [
    {
      badge: 'ميزة 2026',
      title: 'ملفات التأمين والتعاضدية (CNOPS / CNSS)',
      desc: 'إعداد كامل وسريع لملفات التعويض الصحي والفواتير الطبية لتسهيل استرجاع مصاريف علاجكم بكل راحة.',
      icon: FileCheck2,
    },
    {
      badge: 'راحة تامة',
      title: 'بروتوكول علاج 100% بدون ألم',
      desc: 'تخدير سطحي وموضعي حديث ولطيف يزيل الخوف تماماً لدى الأطفال والكبار منذ اللحظة الأولى.',
      icon: HeartHandshake,
    },
    {
      badge: 'تقنية 4K 3D',
      title: 'معاينة رقمية للابتسامة قبل العلاج',
      desc: 'شاهد نتيجة تبييض الأسنان أو عدسات السيراميك E-Max بتقنية 4K 3D PRO قبل البدء الفعلي.',
      icon: Sparkles,
    },
    {
      badge: 'استجابة فورية',
      title: 'حجز وتأكيد فوري عبر WhatsApp',
      desc: 'تأكيد سريع للمواعيد عبر واتساب بنقرة واحدة مع أولوية استقبال الحالات المستعجلة في نفس اليوم.',
      icon: Zap,
    },
  ],
};

export const Clinic2026Features: React.FC<Clinic2026FeaturesProps> = ({ lang }) => {
  const [sliderPos, setSliderPos] = useState(55);
  const cards = lang === 'ar' ? FEATURES_2026.ar : FEATURES_2026.fr;

  const waUrl = `https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً د. سعيد محمد ياسين، أود الاستفادة من استشارة تشخيص الابتسامة 2026 وحجز موعد.'
      : 'Bonjour Dr. Said Mohammed Yassine, je souhaite réserver un bilan sourire 2026 au Cabinet Family Dental.'
  )}`;

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-[#F0F9FF]/70 to-white border-t border-[#D8EEF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
            <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
            {lang === 'ar'
              ? 'تجربة المريض الحديثة 2026 • فاس'
              : 'Expérience Patient Nouvelle Génération 2026 • Fès'}
          </span>
          <h2 className="font-display-serif text-3xl sm:text-4xl text-[#0F2942]">
            {lang === 'ar'
              ? 'لماذا يفضل المرضى في فاس عيادة د. سعيد محمد ياسين؟'
              : 'Ce qui Fait la Différence au Cabinet Family Dental en 2026'}
          </h2>
          <p className="text-sm sm:text-base text-[#3B5B76]">
            {lang === 'ar'
              ? 'جمعنا لكم أحدث معايير طب الأسنان الحديث لعام 2026: راحة بدون ألم، شفافية تامة، وتسهيلات في ملفات التأمين والحجز الفوري.'
              : 'Une approche moderne pensée pour votre confort : soins indolores, simulation esthétique 3D, dossiers mutuelle CNOPS/CNSS et réservation WhatsApp directe.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left 7 Columns: 4 Key 2026 Patient-Magnet Pillars */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {cards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="card-atelier rounded-2xl p-6 space-y-3 bg-white hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#E0F2FE] to-[#CCFBF1] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F0F9FF] border border-[#D8EEF8] text-[11px] font-bold text-[#14B8A6]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F2942]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#3B5B76] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right 5 Columns: Interactive Photographic Before/After Smile Reveal */}
          <div className="lg:col-span-5 rounded-3xl border border-[#BAE6FD] bg-white p-5 sm:p-6 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#0EA5E9]" />
                <h3 className="text-sm sm:text-base font-bold text-[#0F2942]">
                  {lang === 'ar'
                    ? 'نتيجة تجميل وتبييض الابتسامة (قبل / بعد)'
                    : 'Résultat Éclat & Sourire (Avant / Après)'}
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#10B981] font-mono-tabular text-[11px] font-bold">
                E-Max & LED
              </span>
            </div>

            {/* Interactive Photo Comparison Container */}
            <div className="relative h-60 rounded-2xl overflow-hidden border border-[#D8EEF8] select-none">
              {/* AFTER Image (Full Radiant Smile) */}
              <img
                src="/images/smile-after.jpg"
                alt="After smile makeover at Cabinet Family Dental"
                className="w-full h-full object-cover brightness-105 contrast-105"
              />

              {/* BEFORE Image Clipped (Warm/Pre-Whitening Tone) */}
              <div
                style={{ width: `${100 - sliderPos}%` }}
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#0EA5E9]"
              >
                <img
                  src="/images/smile-after.jpg"
                  alt="Before whitening"
                  className="w-full h-full object-cover max-w-none sepia-[0.28] brightness-90 contrast-95"
                  style={{ width: '420px' }}
                />
              </div>

              <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#0F2942]/75 text-white text-[10px] font-bold backdrop-blur-xs">
                {lang === 'ar' ? 'قبل التبييض' : 'Avant'}
              </span>
              <span className="absolute top-3 end-3 px-2.5 py-1 rounded-full bg-[#0EA5E9] text-white text-[10px] font-bold shadow-xs">
                {lang === 'ar' ? 'بعد (نتيجة فورية)' : 'Après (Éclat Naturel)'}
              </span>
            </div>

            {/* Slider Control */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-[#3B5B76]">
                <span>{lang === 'ar' ? 'حرك للمقارنة:' : 'Glisser pour comparer :'}</span>
                <span className="font-mono-tabular text-[#0EA5E9] font-bold">
                  +{Math.round(sliderPos / 10)} {lang === 'ar' ? 'درجات إشراق' : 'Teintes VITA'}
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={85}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full accent-[#0EA5E9] cursor-pointer"
                aria-label="Smile transformation comparison slider"
              />
            </div>

            <div className="pt-1 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3B5B76]">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>
                  {lang === 'ar'
                    ? 'ملفات CNOPS / CNSS مقبولة'
                    : 'Dossiers CNOPS / CNSS acceptés'}
                </span>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold shadow-sm transition-all"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar' ? 'احجز عبر WhatsApp' : 'RDV WhatsApp'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
