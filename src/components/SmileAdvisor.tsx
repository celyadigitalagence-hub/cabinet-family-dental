import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Calendar,
  Stethoscope,
  Sliders,
  Eye,
  Layers,
} from 'lucide-react';
import {
  TRIAGE_OPTIONS,
  CLINIC_INFO,
  type LanguageCode,
} from '../lib/clinicData';

interface SmileAdvisorProps {
  lang: LanguageCode;
  onSelectRecommendation: (serviceId: string, note: string) => void;
}

const SHADE_GUIDE = [
  {
    code: 'A3',
    name: { en: 'Baseline Natural', fr: 'Teinte Initiale A3', ar: 'اللون الأساسي A3' },
    swatch: '#EADBC4',
    cervicalColor: '#DBC098',
    bodyColor: '#EFE1C6',
    incisalColor: '#F6EFE0',
    glossOpacity: 0.45,
    gain: '+0 Shades',
    reflectance: '68%',
    thickness: 'Émail Naturel',
    treatment: {
      en: 'Before Whitening / Ultrasonic Scaling',
      fr: 'Avant Détartrage & Éclaircissement',
      ar: 'قبل التنظيف والتبييض',
    },
  },
  {
    code: 'A1',
    name: { en: 'Luminous Ivory', fr: 'Ivoire Lumineux A1', ar: 'عاجي مشرق A1' },
    swatch: '#F6F1E6',
    cervicalColor: '#EAE0CA',
    bodyColor: '#F7F3E8',
    incisalColor: '#FCFBF7',
    glossOpacity: 0.72,
    gain: '+4 Shades',
    reflectance: '84%',
    thickness: 'AirFlow 3D',
    treatment: {
      en: '1 Session Ultrasonic Scaling + AirFlow Polish',
      fr: '1 Séance Détartrage Ultrasonique + Aéropolissage',
      ar: 'جلسة تنظيف الجير وتلميع المينا',
    },
  },
  {
    code: 'B1',
    name: { en: 'Natural Pearl White', fr: 'Blanc Perle Naturel B1', ar: 'أبيض لؤلؤي طبيعي B1' },
    swatch: '#FBFDFD',
    cervicalColor: '#EEF5F8',
    bodyColor: '#FAFCFE',
    incisalColor: '#FFFFFF',
    glossOpacity: 0.88,
    gain: '+8 Shades',
    reflectance: '94%',
    thickness: 'Laser LED Cold',
    treatment: {
      en: 'Clinical Cold-Light LED Teeth Whitening (60 min)',
      fr: 'Blanchiment Clinique LED Lumière Froide (60 min)',
      ar: 'تبييض الأسنان الاحترافي بالضوء البارد (60 دقيقة)',
    },
  },
  {
    code: 'OM1',
    name: { en: 'E-Max Ceramic Perfection', fr: 'Éclat Céramique E-Max OM1', ar: 'بياض عدسات السيراميك E-Max' },
    swatch: '#FFFFFF',
    cervicalColor: '#F5FAFF',
    bodyColor: '#FFFFFF',
    incisalColor: '#E6F6FF',
    glossOpacity: 0.99,
    gain: '3D PRO E-Max',
    reflectance: '99.8%',
    thickness: '0.3mm E-Max PRO',
    treatment: {
      en: 'Custom Ultra-Thin E-Max Veneers / Zirconia Crowns',
      fr: 'Facettes Pelliculaires E-Max 4K 3D PRO / Zircone',
      ar: 'عدسات الأسنان الخزفية E-Max 4K 3D PRO أو تيجان الزيركون',
    },
  },
];

// Sculpted anatomical maxillary teeth paths (FDI #14 to #24) for 3D PRO rendering
const MAXILLARY_PRO_TEETH = [
  {
    fdi: '14',
    name: { fr: '1ère Prémolaire D.', ar: 'الضاحك الأول أيمن' },
    path: 'M 22,56 C 22,42 46,42 48,56 L 46,94 C 45,104 38,108 35,108 C 31,108 24,104 23,94 Z',
    specX: 29,
    specY: 56,
    specW: 7,
    specH: 36,
    cx: 35,
    cy: 80,
  },
  {
    fdi: '13',
    name: { fr: 'Canine Sup. D.', ar: 'الناب العلوي الأيمن' },
    path: 'M 49,50 C 50,34 80,34 82,50 L 79,98 C 77,110 68,117 65,117 C 61,117 52,110 50,98 Z',
    specX: 58,
    specY: 50,
    specW: 9,
    specH: 48,
    cx: 65,
    cy: 82,
  },
  {
    fdi: '12',
    name: { fr: 'Incisive Latérale D.', ar: 'الرباعية العلوية اليمنى' },
    path: 'M 83,46 C 85,31 119,31 121,46 L 119,104 C 118,114 112,117 102,117 C 92,117 85,114 84,104 Z',
    specX: 93,
    specY: 48,
    specW: 11,
    specH: 52,
    cx: 102,
    cy: 82,
  },
  {
    fdi: '11',
    name: { fr: 'Incisive Centrale D.', ar: 'الثنية المركزية اليمنى' },
    path: 'M 122,40 C 125,24 173,24 176,40 L 175,112 C 174,121 166,124 149,124 C 132,124 124,121 123,112 Z',
    specX: 136,
    specY: 42,
    specW: 14,
    specH: 64,
    cx: 149,
    cy: 82,
  },
  {
    fdi: '21',
    name: { fr: 'Incisive Centrale G.', ar: 'الثنية المركزية اليسرى' },
    path: 'M 180,40 C 183,24 231,24 234,40 L 233,112 C 232,121 224,124 207,124 C 190,124 182,121 181,112 Z',
    specX: 194,
    specY: 42,
    specW: 14,
    specH: 64,
    cx: 207,
    cy: 82,
  },
  {
    fdi: '22',
    name: { fr: 'Incisive Latérale G.', ar: 'الرباعية العلوية اليسرى' },
    path: 'M 235,46 C 237,31 271,31 273,46 L 272,104 C 271,114 264,117 254,117 C 244,117 238,114 237,104 Z',
    specX: 246,
    specY: 48,
    specW: 11,
    specH: 52,
    cx: 254,
    cy: 82,
  },
  {
    fdi: '23',
    name: { fr: 'Canine Sup. G.', ar: 'الناب العلوي الأيسر' },
    path: 'M 274,50 C 276,34 306,34 307,50 L 306,98 C 304,110 295,117 291,117 C 288,117 279,110 277,98 Z',
    specX: 285,
    specY: 50,
    specW: 9,
    specH: 48,
    cx: 291,
    cy: 82,
  },
  {
    fdi: '24',
    name: { fr: '1ère Prémolaire G.', ar: 'الضاحك الأول أيسر' },
    path: 'M 308,56 C 310,42 334,42 334,56 L 333,94 C 332,104 325,108 321,108 C 318,108 311,104 310,94 Z',
    specX: 316,
    specY: 56,
    specW: 7,
    specH: 36,
    cx: 321,
    cy: 80,
  },
];

const MANDIBULAR_PRO_TEETH = [
  { id: 'm1', x: 40, y: 125, w: 26, h: 38, rx: 9 },
  { id: 'm2', x: 67, y: 127, w: 29, h: 42, rx: 10 },
  { id: 'm3', x: 97, y: 129, w: 30, h: 44, rx: 9 },
  { id: 'm4', x: 128, y: 130, w: 29, h: 45, rx: 8 },
  { id: 'm5', x: 158, y: 130, w: 29, h: 45, rx: 8 },
  { id: 'm6', x: 188, y: 129, w: 30, h: 44, rx: 9 },
  { id: 'm7', x: 219, y: 127, w: 29, h: 42, rx: 10 },
  { id: 'm8', x: 249, y: 125, w: 26, h: 38, rx: 9 },
  { id: 'm9', x: 276, y: 123, w: 24, h: 35, rx: 8 },
];

export const SmileAdvisor: React.FC<SmileAdvisorProps> = ({
  lang,
  onSelectRecommendation,
}) => {
  const [selectedTriageId, setSelectedTriageId] = useState<string>(TRIAGE_OPTIONS[0].id);
  const [selectedShadeIndex, setSelectedShadeIndex] = useState<number>(3);
  const [splitPercent, setSplitPercent] = useState<number>(80);
  const [viewAngle, setViewAngle] = useState<'front' | 'left3d' | 'right3d'>('front');
  const [selectedToothFdi, setSelectedToothFdi] = useState<string>('11');
  const [mouseTilt, setMouseTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const activeTriage =
    TRIAGE_OPTIONS.find((item) => item.id === selectedTriageId) || TRIAGE_OPTIONS[0];
  const activeShade = SHADE_GUIDE[selectedShadeIndex];
  const baselineShade = SHADE_GUIDE[0];
  const activeToothObj =
    MAXILLARY_PRO_TEETH.find((t) => t.fdi === selectedToothFdi) || MAXILLARY_PRO_TEETH[3];

  const baseRotateY =
    viewAngle === 'left3d' ? 15 : viewAngle === 'right3d' ? -15 : 0;
  const perspectiveTransform = `perspective(760px) rotateY(${
    baseRotateY + mouseTilt.ry
  }deg) rotateX(${2 + mouseTilt.rx}deg) scale(1.02)`;

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({
      ry: Math.round(nx * 14),
      rx: Math.round(-ny * 10),
    });
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F0F9FF] border-y border-[#D8EEF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#D8EEF8] text-xs font-semibold text-[#0EA5E9] mb-3">
            <Stethoscope className="w-3.5 h-3.5 text-[#14B8A6]" />
            {lang === 'fr'
              ? 'Orientation Clinique Interactive & Simulateur 4K 3D PRO'
              : 'المستشار الطبي التفاعلي ومحاكاة تجميل الابتسامة 4K 3D PRO'}
          </span>
          <h2 className="font-display-serif text-3xl sm:text-4xl text-[#0F2942] mb-3">
            {lang === 'fr'
              ? 'Identifiez le Soin Adapté à Votre Besoin'
              : 'حدد العلاج الأنسب لحالتك وابتسامتك'}
          </h2>
          <p className="text-[#3B5B76] text-sm sm:text-base">
            {lang === 'fr'
              ? 'Sélectionnez votre motif de consultation ou explorez notre simulateur 4K 3D PRO de teintes esthétiques VITA (Blanchiment & Facettes Céramiques E-Max).'
              : 'اختر سبب الزيارة أو استكشف محاكاة درجات بياض الأسنان (التبييض وعدسات السيراميك 4K 3D PRO) لتحضير زيارتك مع الدكتور سعيد محمد ياسين.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Interactive Symptom & Goal Triage */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#D8EEF8] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-5">
              <h3 className="text-lg font-bold text-[#0F2942]">
                {lang === 'fr'
                  ? '1. Quel est votre besoin principal ?'
                  : '1. ما هو سبب زيارتك الرئيسي؟'}
              </h3>
              <span className="text-xs font-mono-tabular text-[#64829A]">
                5 {lang === 'fr' ? 'Profils' : 'خيارات'}
              </span>
            </div>

            <div className="space-y-2.5 mb-6">
              {TRIAGE_OPTIONS.map((option) => {
                const isSelected = option.id === selectedTriageId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedTriageId(option.id)}
                    className={`w-full text-start p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-[#0EA5E9] bg-[#F0F9FF]/80 shadow-xs'
                        : 'border-[#D8EEF8] bg-[#F8FDFF]/60 hover:bg-white hover:border-[#0EA5E9]/40'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-sm sm:text-base text-[#0F2942]">
                        {option.label[lang]}
                      </p>
                      <p className="text-xs sm:text-sm text-[#3B5B76] mt-0.5">
                        {option.symptomDesc[lang]}
                      </p>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'border-[#0EA5E9] bg-[#0EA5E9] text-white'
                          : 'border-[#64829A]/40'
                      }`}
                    >
                      {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Recommendation Output Box */}
            <div className="rounded-2xl bg-[#F8FDFF] border border-[#0EA5E9]/20 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0EA5E9] text-white text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                  {activeTriage.urgencyBadge[lang]}
                </span>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#64829A] mb-1">
                  {lang === 'fr'
                    ? 'Recommandation du Dr. Said Mohammed Yassine'
                    : 'توصية الدكتور سعيد محمد ياسين'}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#0F2942] leading-relaxed">
                  {activeTriage.recommendation[lang]}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-[#3B5B76]">
                  {CLINIC_INFO.address[lang]}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectRecommendation(
                      activeTriage.serviceId,
                      activeTriage.label[lang]
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#14B8A6]" />
                  <span>
                    {lang === 'fr' ? 'Planifier ce Soin' : 'احجز هذا الموعد'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: 4K 3D PRO VITA Tooth Shade & Ceramic Veneer Simulator */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#D8EEF8] p-6 sm:p-7 shadow-md space-y-5">
            {/* Header with exact requested title & 4K 3D + 3D PRO Badges */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#14B8A6] flex items-center justify-center text-white shadow-xs shrink-0 mt-0.5">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-sm sm:text-base font-bold text-[#0F2942]">
                      محاكاة درجات بياض الأسنان • Teintier 3D
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-[#0EA5E9] text-white font-mono-tabular text-[10px] font-extrabold tracking-wider uppercase shadow-2xs">
                      4K 3D
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-[#14B8A6] to-[#0284C7] text-white font-mono-tabular text-[10px] font-extrabold tracking-wider uppercase shadow-2xs">
                      3D PRO
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#0284C7] mt-0.5">
                    التبييض وعدسات السيراميك • Blanchiment & Facettes E-Max 4K 3D
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#F0F9FF] border border-[#BAE6FD] text-[#0284C7] font-mono-tabular text-xs font-extrabold shrink-0">
                {activeShade.code}
              </span>
            </div>

            {/* 4K 3D PRO Dental Arch Viewport */}
            <div className="relative rounded-2xl overflow-hidden border border-[#BAE6FD] bg-gradient-to-b from-[#091E32] via-[#0F2E4A] to-[#081A2B] p-4 shadow-inner">
              {/* Top Viewport HUD */}
              <div className="flex items-center justify-between text-[11px] text-white/90 mb-3">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  {activeShade.name[lang]}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15 font-mono-tabular text-[10px] text-[#38BDF8]">
                    {activeShade.thickness}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#14B8A6]/25 border border-[#14B8A6]/40 font-mono-tabular text-[10px] text-[#5EEAD4] font-bold">
                    {activeShade.reflectance}
                  </span>
                </div>
              </div>

              {/* 3D PRO Interactive Stage with Mouse-Tilt & Anatomical Crowns */}
              <div
                onMouseMove={handleStageMouseMove}
                onMouseLeave={() => setMouseTilt({ rx: 0, ry: 0 })}
                className="relative h-56 sm:h-60 rounded-xl overflow-hidden bg-gradient-to-b from-[#9E3944] via-[#75202A] to-[#4A1118] border border-white/15 shadow-2xl flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
              >
                <div
                  className="w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
                  style={{ transform: perspectiveTransform }}
                >
                  <svg
                    viewBox="0 0 356 188"
                    className="w-full h-full drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)]"
                  >
                    <defs>
                      <linearGradient id="proGingivaUpper" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E47E8B" />
                        <stop offset="60%" stopColor="#CF5B6B" />
                        <stop offset="100%" stopColor="#B24150" />
                      </linearGradient>
                      <linearGradient id="proGingivaLower" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#B84655" />
                        <stop offset="45%" stopColor="#D56674" />
                        <stop offset="100%" stopColor="#E68591" />
                      </linearGradient>

                      {/* 4K 3D PRO Ceramic Enamel Gradient */}
                      <linearGradient id="proToothActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={activeShade.cervicalColor} />
                        <stop offset="26%" stopColor={activeShade.bodyColor} />
                        <stop offset="82%" stopColor={activeShade.bodyColor} />
                        <stop offset="100%" stopColor={activeShade.incisalColor} />
                      </linearGradient>

                      {/* Baseline A3 Dentin Shader */}
                      <linearGradient id="proToothBefore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={baselineShade.cervicalColor} />
                        <stop offset="30%" stopColor={baselineShade.bodyColor} />
                        <stop offset="85%" stopColor={baselineShade.bodyColor} />
                        <stop offset="100%" stopColor={baselineShade.incisalColor} />
                      </linearGradient>

                      {/* 3D PRO Spherical & Mesial-Distal Ambient Occlusion */}
                      <linearGradient id="proCylinderDepth" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#091E32" stopOpacity="0.26" />
                        <stop offset="16%" stopColor="#FFFFFF" stopOpacity="0.18" />
                        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.4" />
                        <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#091E32" stopOpacity="0.28" />
                      </linearGradient>

                      {/* 4K Studio Softbox Specular Reflection */}
                      <linearGradient id="proSpecular4K" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={activeShade.glossOpacity} />
                        <stop offset="50%" stopColor="#FFFFFF" stopOpacity={activeShade.glossOpacity * 0.5} />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.22" />
                      </linearGradient>

                      <clipPath id="proBeforeClip">
                        <rect
                          x="0"
                          y="0"
                          width={(356 * (100 - splitPercent)) / 100}
                          height="188"
                        />
                      </clipPath>
                    </defs>

                    {/* Dark Intraoral Cavity */}
                    <ellipse cx="178" cy="110" rx="160" ry="64" fill="#23070C" />

                    {/* Upper Gingival Festoons & Interdental Papillae */}
                    <path
                      d="M10,8 H346 V68 Q265,36 178,36 Q91,36 10,68 Z"
                      fill="url(#proGingivaUpper)"
                    />
                    <path
                      d="M48,54 L51,68 L54,54 M81,48 L84,65 L87,48 M120,42 L123,63 L126,42 M175,38 L178,62 L181,38 M231,42 L234,63 L237,42 M270,48 L273,65 L276,48 M305,54 L308,68 L311,54"
                      fill="#C95262"
                    />

                    {/* Lower Gingival Arch */}
                    <path
                      d="M20,184 H336 V138 Q255,160 178,160 Q101,160 20,138 Z"
                      fill="url(#proGingivaLower)"
                    />

                    {/* Lower Mandibular Arch (3D PRO) */}
                    {MANDIBULAR_PRO_TEETH.map((t) => (
                      <g key={t.id}>
                        <rect
                          x={t.x}
                          y={t.y}
                          width={t.w}
                          height={t.h}
                          rx={t.rx}
                          fill="url(#proToothActive)"
                          stroke="#CBD5E1"
                          strokeWidth="0.7"
                        />
                        <rect
                          x={t.x}
                          y={t.y}
                          width={t.w}
                          height={t.h}
                          rx={t.rx}
                          fill="url(#proCylinderDepth)"
                        />
                        <rect
                          x={t.x + 5}
                          y={t.y + 4}
                          width={t.w * 0.34}
                          height={t.h * 0.55}
                          rx="4"
                          fill="url(#proSpecular4K)"
                        />
                      </g>
                    ))}

                    {/* Upper Sculpted Anatomical Maxillary Arch — AFTER (4K 3D PRO) */}
                    {MAXILLARY_PRO_TEETH.map((t) => {
                      const isPicked = selectedToothFdi === t.fdi;
                      return (
                        <g
                          key={t.fdi}
                          onClick={() => setSelectedToothFdi(t.fdi)}
                          className="cursor-pointer"
                        >
                          <path
                            d={t.path}
                            fill="url(#proToothActive)"
                            stroke={isPicked ? '#38BDF8' : '#D8EEF8'}
                            strokeWidth={isPicked ? '2.2' : '0.9'}
                          />
                          <path d={t.path} fill="url(#proCylinderDepth)" />
                          {/* 4K Vertical Enamel Lobe Highlight */}
                          <rect
                            x={t.specX}
                            y={t.specY}
                            width={t.specW}
                            height={t.specH}
                            rx="4.5"
                            fill="url(#proSpecular4K)"
                          />
                          {/* Studio Twin Point Light */}
                          <circle
                            cx={t.specX + t.specW + 5}
                            cy={t.specY + 12}
                            r="2.4"
                            fill="#FFFFFF"
                            opacity={activeShade.glossOpacity}
                          />
                        </g>
                      );
                    })}

                    {/* BEFORE Layer Clipped on Left Side */}
                    <g clipPath="url(#proBeforeClip)">
                      {MAXILLARY_PRO_TEETH.map((t) => (
                        <g key={`before-${t.fdi}`}>
                          <path
                            d={t.path}
                            fill="url(#proToothBefore)"
                            stroke="#C8B696"
                            strokeWidth="0.9"
                          />
                          <path d={t.path} fill="url(#proCylinderDepth)" />
                        </g>
                      ))}
                    </g>

                    {/* Interactive Split Laser Line */}
                    <line
                      x1={(356 * (100 - splitPercent)) / 100}
                      y1="12"
                      x2={(356 * (100 - splitPercent)) / 100}
                      y2="176"
                      stroke="#38BDF8"
                      strokeWidth="2.4"
                      strokeDasharray="4 2"
                    />
                  </svg>
                </div>

                {/* Top-Start Selected Tooth FDI Inspector Pill */}
                <div className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-lg bg-[#091E32]/85 backdrop-blur-xs border border-white/15 text-[10px] text-white flex items-center gap-1.5">
                  <Layers className="w-3 h-3 text-[#38BDF8]" />
                  <span className="font-mono-tabular font-bold text-[#38BDF8]">
                    #{activeToothObj.fdi}
                  </span>
                  <span>{activeToothObj.name[lang === 'ar' ? 'ar' : 'fr']}</span>
                </div>

                {/* Bottom Floating Labels */}
                <span className="absolute bottom-2.5 start-2.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] font-bold text-[#EADBC4]">
                  {lang === 'ar' ? 'قبل (A3)' : 'Avant (A3)'}
                </span>
                <span className="absolute bottom-2.5 end-2.5 px-2.5 py-0.5 rounded bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] text-[10px] font-extrabold text-white shadow-xs">
                  3D PRO • {activeShade.code}
                </span>
              </div>

              {/* Interactive 3D PRO Controls Bar */}
              <div className="mt-3.5 space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold text-[#BAE6FD] whitespace-nowrap">
                    {lang === 'ar' ? 'شريط 3D PRO:' : 'Scan 3D PRO:'}
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={95}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    className="w-full accent-[#38BDF8] cursor-pointer h-1.5 bg-white/20 rounded-lg"
                    aria-label="3D PRO shade comparison slider"
                  />
                  <span className="text-[11px] font-mono-tabular font-bold text-[#5EEAD4]">
                    {splitPercent}%
                  </span>
                </div>

                {/* 3D Camera Angle Switcher */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#BAE6FD]">
                    <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
                    {lang === 'ar' ? 'زاوية 3D PRO:' : 'Caméra 3D PRO:'}
                  </span>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: 'left3d', label: lang === 'ar' ? 'يمين 3D' : 'Droit 3D' },
                        { id: 'front', label: lang === 'ar' ? 'أمامي 4K PRO' : 'Face 4K PRO' },
                        { id: 'right3d', label: lang === 'ar' ? 'يسار 3D' : 'Gauche 3D' },
                      ] as const
                    ).map((cam) => (
                      <button
                        key={cam.id}
                        type="button"
                        onClick={() => setViewAngle(cam.id)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                          viewAngle === cam.id
                            ? 'bg-[#0EA5E9] text-white shadow-2xs'
                            : 'bg-white/10 text-white/75 hover:bg-white/20'
                        }`}
                      >
                        {cam.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#E0F2FE] mt-3 text-center font-medium border-t border-white/10 pt-2.5">
                {activeShade.treatment[lang]}
              </p>
            </div>

            {/* Shade Selector Pills */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#64829A] mb-2.5">
                {lang === 'fr'
                  ? 'Sélectionner la teinte E-Max 4K 3D PRO :'
                  : 'اختر درجة بياض الأسنان وعدسات السيراميك 4K 3D PRO:'}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {SHADE_GUIDE.map((shade, idx) => (
                  <button
                    key={shade.code}
                    type="button"
                    onClick={() => setSelectedShadeIndex(idx)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedShadeIndex === idx
                        ? 'border-[#0EA5E9] bg-[#F0F9FF] ring-2 ring-[#0EA5E9]/20 shadow-xs'
                        : 'border-[#D8EEF8] bg-[#F8FDFF] hover:bg-white'
                    }`}
                  >
                    <span
                      style={{
                        background: `linear-gradient(135deg, ${shade.bodyColor} 0%, ${shade.incisalColor} 60%, ${shade.cervicalColor} 100%)`,
                      }}
                      className="block w-full h-6 rounded-lg border border-[#BAE6FD] mb-1.5 shadow-inner"
                    />
                    <span className="block font-mono-tabular text-xs font-bold text-[#0F2942]">
                      {shade.code}
                    </span>
                    <span className="block text-[10px] font-medium text-[#0284C7]">
                      {shade.reflectance}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectRecommendation(
                  'cosmetic',
                  `4K 3D PRO Shade ${activeShade.code} - ${activeShade.name[lang]}`
                )
              }
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] hover:from-[#0284C7] hover:to-[#0D9488] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#0EA5E9]/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>
                {lang === 'fr'
                  ? `Réserver ce Sourire 4K 3D PRO (${activeShade.code})`
                  : `احجز استشارة تجميل وعدسات 4K 3D PRO (${activeShade.code})`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
