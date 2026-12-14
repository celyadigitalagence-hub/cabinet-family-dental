export type LanguageCode = 'en' | 'fr' | 'ar';

export interface LanguageConfig {
  code: LanguageCode;
  label: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: Record<LanguageCode, LanguageConfig> = {
  en: { code: 'en', label: 'English', shortLabel: 'EN', dir: 'ltr' },
  fr: { code: 'fr', label: 'Français', shortLabel: 'FR', dir: 'ltr' },
  ar: { code: 'ar', label: 'العربية', shortLabel: 'عربي', dir: 'rtl' },
};

export const CLINIC_INFO = {
  name: 'Cabinet Family Dental',
  doctor: {
    en: 'Dr. Said Mohammed Yassine',
    fr: 'Dr. Said Mohammed Yassine',
    ar: 'د. سعيد محمد ياسين',
  },
  title: {
    en: 'Dental Surgery & Cosmetic Dentistry',
    fr: 'Chirurgie et Esthétique Dentaire',
    ar: 'جراحة وتجميل الأسنان',
  },
  credentials: {
    en: 'Doctor of Dental Surgery • Prosthetics, Orthodontics & Family Care',
    fr: 'Docteur en Chirurgie Dentaire • Prothèse, Orthodontie & Soins Familiaux',
    ar: 'دكتور في جراحة الأسنان • التركيبات، التقويم ورعاية الأسرة',
  },
  phones: ['05 32 07 59 57', '06 38 67 46 63'],
  phoneClean: ['0532075957', '0638674663'],
  whatsappIntl: '212638674663',
  address: {
    en: '1er étage, App 2, N° 56,zouagha Haut, Fès',
    fr: '1er étage, App 2, N° 56,zouagha Haut, Fès',
    ar: 'الطابق الأول، شقة 2، رقم 56، زواغة العليا (zouagha Haut)، فاس',
  },
  neighborhood: {
    en: '1er étage, App 2, N° 56,zouagha Haut, Fès',
    fr: '1er étage, App 2, N° 56,zouagha Haut, Fès',
    ar: 'الطابق الأول، شقة 2، رقم 56، زواغة العليا، فاس',
  },
  email: {
    en: 'cabinetfamilydental@gmail.com',
    fr: 'cabinetfamilydental@gmail.com',
    ar: 'cabinetfamilydental@gmail.com',
  },
  hours: {
    en: "Horaires d'ouverture • 9h00-13h00 / 15h00-18h00     Samedi  9h00-13h00",
    fr: "Horaires d'ouverture • 9h00-13h00 / 15h00-18h00     Samedi  9h00-13h00",
    ar: "أوقات العمل • 9h00-13h00 / 15h00-18h00     السبت  9h00-13h00",
  },
  sundayHours: {
    en: 'Sunday: Closed (Urgent Call Line Available)',
    fr: 'Dimanche: Fermé (Ligne d’urgence disponible)',
    ar: 'الأحد: مغلق (خط الطوارئ متاح)',
  },
};

export const NAV_LINKS: Record<
  LanguageCode,
  Array<{ key: string; label: string; href: string }>
> = {
  en: [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'about', label: 'About', href: '/about' },
    { key: 'services', label: 'Services', href: '/services' },
    { key: 'contact', label: 'Contact', href: '/contact' },
    { key: 'privacy', label: 'Privacy Policy', href: '/privacy' },
  ],
  fr: [
    { key: 'home', label: 'Accueil', href: '/' },
    { key: 'about', label: 'Cabinet', href: '/about' },
    { key: 'services', label: 'Soins', href: '/services' },
    { key: 'contact', label: 'Contact', href: '/contact' },
    { key: 'privacy', label: 'Confidentialité', href: '/privacy' },
  ],
  ar: [
    { key: 'home', label: 'الرئيسية', href: '/' },
    { key: 'about', label: 'عن العيادة', href: '/about' },
    { key: 'services', label: 'الخدمات', href: '/services' },
    { key: 'contact', label: 'الاتصال', href: '/contact' },
    { key: 'privacy', label: 'سياسة الخصوصية', href: '/privacy' },
  ],
};

export interface DentalServiceItem {
  id: string;
  category: 'surgery' | 'aesthetic' | 'family';
  title: string;
  description: string;
  icon: string;
  duration: string;
  comfortLevel: string;
  badge: string;
  highlights: string[];
  protocolSteps: Array<{ step: string; detail: string }>;
  patientSuitability: string;
}

export const SERVICES_DATA: Record<LanguageCode, DentalServiceItem[]> = {
  en: [
    {
      id: 'surgery',
      category: 'surgery',
      title: 'Dental Surgery',
      description:
        'Gentle surgical procedures including wisdom tooth removal and oral surgery.',
      icon: 'scissors',
      duration: '45–60 min',
      comfortLevel: 'Computer-assisted local anesthesia',
      badge: 'Micro-Surgical Precision',
      highlights: [
        'Impacted wisdom teeth extraction',
        'Apical surgery & gingival contouring',
        'Atraumatic bone & tissue preservation',
      ],
      protocolSteps: [
        {
          step: '1. Digital Radiographic Assessment',
          detail:
            'High-resolution panoramic & periapical imaging to map nerve pathways and root anatomy safely.',
        },
        {
          step: '2. Gentle Local Anesthesia Protocol',
          detail:
            'Topical numbing gel followed by slow, painless local anesthesia for complete comfort.',
        },
        {
          step: '3. Minimally Invasive Procedure & Follow-up',
          detail:
            'Atraumatic micro-surgical technique with personalized post-operative healing support.',
        },
      ],
      patientSuitability: 'Adults & teenagers requiring wisdom tooth or oral surgery care.',
    },
    {
      id: 'cosmetic',
      category: 'aesthetic',
      title: 'Cosmetic Dentistry',
      description:
        'Smile makeovers, veneers, and teeth whitening for a confident, beautiful smile.',
      icon: 'sparkles',
      duration: '40–90 min',
      comfortLevel: 'Non-invasive & sensitivity-free',
      badge: 'Signature Smile Atelier',
      highlights: [
        'Ultra-thin E-Max porcelain veneers',
        'Clinical LED cold-light teeth whitening',
        'Natural aesthetic composite bonding',
      ],
      protocolSteps: [
        {
          step: '1. Facial & Shade Harmony Analysis',
          detail:
            'Selection of natural VITA tooth shades tailored to your complexion and lip dynamics.',
        },
        {
          step: '2. Enamel-Conserving Preparation',
          detail:
            'Minimal-prep veneer design or enamel-safe whitening gel activation with gingival protection.',
        },
        {
          step: '3. Final Bonding & High-Gloss Polish',
          detail:
            'Precision bonding for a luminous, natural-looking smile with long-lasting brilliance.',
        },
      ],
      patientSuitability: 'Patients seeking whiter teeth, gap closure, or complete smile harmony.',
    },
    {
      id: 'care',
      category: 'family',
      title: 'General Dental Care',
      description:
        'Routine check-ups, cleanings, fillings, and preventive care for the whole family.',
      icon: 'tooth',
      duration: '30–45 min',
      comfortLevel: 'Gentle ultrasonic care for all ages',
      badge: 'Whole Family Prevention',
      highlights: [
        'Ultrasonic scaling & airflow polishing',
        'Invisible tooth-colored composite fillings',
        'Pediatric cavity prevention & sealants',
      ],
      protocolSteps: [
        {
          step: '1. Comprehensive Oral & Gum Check-up',
          detail:
            'Tooth-by-tooth inspection for early caries detection, enamel wear, and periodontal health.',
        },
        {
          step: '2. Ultrasonic Scaling & Stain Removal',
          detail:
            'Gentle tartar removal using warm-water ultrasonic tips followed by remineralizing polish.',
        },
        {
          step: '3. Preventive Family Care Plan',
          detail:
            'Tailored hygiene coaching for children and adults to maintain healthy teeth year-round.',
        },
      ],
      patientSuitability: 'Children (from age 4), adults, and seniors in Fes.',
    },
    {
      id: 'extractions',
      category: 'surgery',
      title: 'Tooth Extractions',
      description:
        'Painless extractions performed with care and modern anesthesia techniques.',
      icon: 'minus',
      duration: '20–40 min',
      comfortLevel: '100% Pain-free anesthesia guarantee',
      badge: 'Atraumatic Care',
      highlights: [
        'Simple & complex tooth extractions',
        'Gentle pediatric milk-tooth care',
        'Socket preservation for future prosthetics',
      ],
      protocolSteps: [
        {
          step: '1. Pre-Extraction Comfort Check',
          detail:
            'Verification of root structure and soothing topical + local anesthesia before any contact.',
        },
        {
          step: '2. Atraumatic Elevation',
          detail:
            'Delicate ligament release that preserves surrounding gum and bone integrity.',
        },
        {
          step: '3. Hemostasis & Rapid Recovery Kit',
          detail:
            'Written post-care instructions in Arabic/French and direct phone follow-up with Dr. Yassine.',
        },
      ],
      patientSuitability: 'Patients with severely damaged teeth, infection, or orthodontic crowding.',
    },
    {
      id: 'prosthesis',
      category: 'surgery',
      title: 'Dental Prosthetics',
      description:
        'Crowns, bridges, and dentures custom-made to restore function and aesthetics.',
      icon: 'tool',
      duration: '2–3 Visits',
      comfortLevel: 'Biocompatible Zirconia & Ceramics',
      badge: 'Functional Restoration',
      highlights: [
        'Monolithic Zirconia & E-Max crowns',
        'Fixed ceramic bridges for missing teeth',
        'Flexible & precision removable dentures',
      ],
      protocolSteps: [
        {
          step: '1. Occlusal & Prosthetic Study',
          detail:
            'High-precision impressions and bite registration for seamless chewing comfort.',
        },
        {
          step: '2. Aesthetic Provisional Restoration',
          detail:
            'Comfortable temporary crown or bridge so you never leave the clinic without a confident smile.',
        },
        {
          step: '3. Definitive Ceramic Fitting',
          detail:
            'Custom laboratory-crafted zirconia or ceramic restoration matched to adjacent natural teeth.',
        },
      ],
      patientSuitability: 'Patients with missing, fractured, or root-canal treated teeth.',
    },
    {
      id: 'orthodontics',
      category: 'family',
      title: 'Orthodontic Treatment',
      description:
        'Braces and clear aligners to straighten teeth and correct bite alignment.',
      icon: 'align-horizontal',
      duration: '30 min / visit',
      comfortLevel: 'Discreet & progressive alignment',
      badge: 'Children, Teens & Adults',
      highlights: [
        'Invisible clear aligners (Gouttières)',
        'Aesthetic ceramic & modern metallic braces',
        'Early interceptive orthodontics for children',
      ],
      protocolSteps: [
        {
          step: '1. Orthodontic & Bite Diagnosis',
          detail:
            'Complete analysis of dental crowding, jaw alignment, and facial profile balance.',
        },
        {
          step: '2. Custom Appliance or Aligner Setup',
          detail:
            'Placement of low-friction brackets or custom series of transparent removable aligners.',
        },
        {
          step: '3. Monthly Adjustments & Retention',
          detail:
            'Regular gentle progress checks in zouagha Haut until ideal alignment and stabilization.',
        },
      ],
      patientSuitability: 'Children (from age 7), teenagers, and adults seeking straighter teeth.',
    },
  ],
  fr: [
    {
      id: 'surgery',
      category: 'surgery',
      title: 'Chirurgie Dentaire',
      description:
        'Interventions chirurgicales douces, y compris l’extraction des dents de sagesse et la chirurgie orale.',
      icon: 'scissors',
      duration: '45–60 min',
      comfortLevel: 'Anesthésie locale assistée sans douleur',
      badge: 'Précision Micro-Chirurgicale',
      highlights: [
        'Extraction des dents de sagesse incluses',
        'Chirurgie apicale et remodelage gingival',
        'Préservation osseuse et tissulaire atraumatique',
      ],
      protocolSteps: [
        {
          step: '1. Bilan Radiographique Numérique',
          detail:
            'Imagerie précise pour visualiser l’anatomie radiculaire et sécuriser l’intervention.',
        },
        {
          step: '2. Protocole d’Anesthésie Douce',
          detail:
            'Application d’un gel pré-anesthésiant suivie d’une anesthésie locale progressive indolore.',
        },
        {
          step: '3. Acte Mini-Invasif & Suivi Personnalisé',
          detail:
            'Geste chirurgical délicat et accompagnement post-opératoire attentif pour une guérison rapide.',
        },
      ],
      patientSuitability: 'Adultes et adolescents nécessitant une chirurgie orale ou des dents de sagesse.',
    },
    {
      id: 'cosmetic',
      category: 'aesthetic',
      title: 'Esthétique Dentaire',
      description:
        'Redessinage du sourire, facettes et blanchiment pour un sourire confiant et beau.',
      icon: 'sparkles',
      duration: '40–90 min',
      comfortLevel: 'Non-invasif & respectueux de l’émail',
      badge: 'Atelier du Sourire',
      highlights: [
        'Facettes pelliculaires en céramique E-Max',
        'Blanchiment dentaire clinique par lumière froide',
        'Restaurations esthétiques en composite stratifié',
      ],
      protocolSteps: [
        {
          step: '1. Étude Esthétique & Choix de la Teinte',
          detail:
            'Analyse de l’harmonie du visage et sélection de la teinte naturelle idéale selon le teintier VITA.',
        },
        {
          step: '2. Préparation Ultra-Conservatrice',
          detail:
            'Préservation maximale de l’émail naturel et protection gingivale intégrale.',
        },
        {
          step: '3. Collage Haute Précision & Polissage Miroir',
          detail:
            'Finition éclatante et translucidité naturelle pour un sourire harmonieux et durable.',
        },
      ],
      patientSuitability: 'Patients souhaitant éclaircir leur sourire, fermer un diastème ou poser des facettes.',
    },
    {
      id: 'care',
      category: 'family',
      title: 'Soins Dentaires Généraux',
      description:
        'Contrôles de routine, détartrages, obturations et soins préventifs pour toute la famille.',
      icon: 'tooth',
      duration: '30–45 min',
      comfortLevel: 'Ultrasons doux adaptés à toute la famille',
      badge: 'Prévention Familiale',
      highlights: [
        'Détartrage ultrasonique & aéropolissage',
        'Soins conservateurs des caries (composites)',
        'Dentisterie pédiatrique douce pour enfants',
      ],
      protocolSteps: [
        {
          step: '1. Examen Complet Dentaire & Gingival',
          detail:
            'Dépistage précoce des caries, contrôle des gencives et bilan bucco-dentaire complet.',
        },
        {
          step: '2. Détartrage Doux & Polissage Éclat',
          detail:
            'Élimination indolore du tartre et des taches suivie d’un polissage fluoré protecteur.',
        },
        {
          step: '3. Programme Préventif sur Mesure',
          detail:
            'Conseils personnalisés pour enfants et adultes afin de préserver la santé du sourire.',
        },
      ],
      patientSuitability: 'Enfants (dès 4 ans), adultes et seniors à Fès.',
    },
    {
      id: 'extractions',
      category: 'surgery',
      title: 'Extractions Dentaires',
      description:
        'Extractions sans douleur réalisées avec soin et techniques d’anesthésie modernes.',
      icon: 'minus',
      duration: '20–40 min',
      comfortLevel: 'Anesthésie 100% indolore garantie',
      badge: 'Soin Atraumatique',
      highlights: [
        'Extractions simples et chirurgicales sans douleur',
        'Extraction douce des dents de lait chez l’enfant',
        'Préservation alvéolaire pour future prothèse',
      ],
      protocolSteps: [
        {
          step: '1. Mise en Confiance & Anesthésie Locale',
          detail:
            'Vérification complète de l’insensibilisation avant tout geste clinique.',
        },
        {
          step: '2. Mobilisation Atraumatique',
          detail:
            'Instruments fins préservant intégralement la gencive et l’os environnant.',
        },
        {
          step: '3. Conseils Post-Opératoires & Suivi',
          detail:
            'Fiche de soins claire et disponibilité téléphonique directe du Dr. Yassine.',
        },
      ],
      patientSuitability: 'Patients souffrant de dents infectées, fracturées ou encombrées.',
    },
    {
      id: 'prosthesis',
      category: 'surgery',
      title: 'Prothèse Dentaire',
      description:
        'Couronnes, bridges et prothèses fabriquées sur mesure pour restaurer fonction et esthétique.',
      icon: 'tool',
      duration: '2–3 Séances',
      comfortLevel: 'Zircone & Céramique Biocompatibles',
      badge: 'Réhabilitation Sur Mesure',
      highlights: [
        'Couronnes tout-céramique Zircone & E-Max',
        'Bridges fixes pour remplacer les dents absentes',
        'Prothèses amovibles confortables et stables',
      ],
      protocolSteps: [
        {
          step: '1. Étude Occlusale & Prise d’Empreinte',
          detail:
            'Empreintes de haute précision pour garantir un confort masticatoire parfait.',
        },
        {
          step: '2. Couronne Provisoire Esthétique',
          detail:
            'Protection immédiate et maintien de votre sourire pendant la confection prothétique.',
        },
        {
          step: '3. Pose Définitive & Équilibrage',
          detail:
            'Intégration esthétique invisible et ajustement précis avec vos dents naturelles.',
        },
      ],
      patientSuitability: 'Patients souhaitant remplacer une ou plusieurs dents absentes ou fragilisées.',
    },
    {
      id: 'orthodontics',
      category: 'family',
      title: 'Traitement Orthodontique',
      description:
        'Appareils et gouttières transparentes pour aligner les dents et corriger l’occlusion.',
      icon: 'align-horizontal',
      duration: '30 min / visite',
      comfortLevel: 'Alignement progressif et discret',
      badge: 'Enfants, Ados & Adultes',
      highlights: [
        'Gouttières transparentes invisibles (Aligneurs)',
        'Bagues esthétiques céramiques et métalliques',
        'Orthodontie interceptive précoce chez l’enfant',
      ],
      protocolSteps: [
        {
          step: '1. Bilan Orthodontique & Occlusal',
          detail:
            'Étude de l’alignement dentaire, des mâchoires et de l’équilibre du profil facial.',
        },
        {
          step: '2. Pose de l’Appareil ou des Gouttières',
          detail:
            'Solution sur mesure adaptée à votre âge, votre confort et vos attentes esthétiques.',
        },
        {
          step: '3. Suivi Mensuel & Contention Finale',
          detail:
            'Ajustements doux réguliers au cabinet et stabilisation durable de votre nouveau sourire.',
        },
      ],
      patientSuitability: 'Enfants (dès 7 ans), adolescents et adultes cherchant un alignement parfait.',
    },
  ],
  ar: [
    {
      id: 'surgery',
      category: 'surgery',
      title: 'جراحة الأسنان',
      description: 'إجراءات جراحية لطيفة تشمل إزالة ضرس العقل والجراحة الفموية.',
      icon: 'scissors',
      duration: '45–60 دقيقة',
      comfortLevel: 'تخدير موضعي حديث بدون ألم',
      badge: 'دقة جراحية عالية',
      highlights: [
        'خلع جراحي لأضراس العقل المطمورة',
        'جراحة اللثة الدقيقة والحفاظ على الأنسجة',
        'بروتوكول تعقيم أوروبي صارم (Class-B)',
      ],
      protocolSteps: [
        {
          step: '1. التشخيص الإشعاعي الدقيق',
          detail: 'فحص شامل لتحديد موقع الجذور والأعصاب بدقة وأمان تام.',
        },
        {
          step: '2. بروتوكول التخدير الموضعي اللطيف',
          detail: 'تطبيق جل مخدر سطحي متبوع بتخدير موضعي تدريجي يضمن انعدام الألم.',
        },
        {
          step: '3. تدخل جراحي لطيف ومتابعة مستمرة',
          detail: 'تقنية جراحية تحافظ على الأنسجة مع متابعة شخصية لسرعة الالتئام.',
        },
      ],
      patientSuitability: 'البالغون والمراهقون الذين يحتاجون لجراحة الفم أو ضرس العقل.',
    },
    {
      id: 'cosmetic',
      category: 'aesthetic',
      title: 'تجميل الأسنان',
      description: 'تصميم الابتسامة والقشور الخزفية وتبييض الأسنان لابتسامة واثقة وجميلة.',
      icon: 'sparkles',
      duration: '40–90 دقيقة',
      comfortLevel: 'آمن تماماً على مينا الأسنان',
      badge: 'تصميم الابتسامة الطبيعي',
      highlights: [
        'عدسات الأسنان الخزفية الرقيقة (فينير E-Max)',
        'تبييض الأسنان الاحترافي بالضوء البارد',
        'حشوات تجميلية متطابقة تماماً مع لون السن',
      ],
      protocolSteps: [
        {
          step: '1. دراسة تناسق الوجه واختيار درجة اللون',
          detail: 'اختيار اللون الطبيعي الأنسب لملامح الوجه ولون البشرة.',
        },
        {
          step: '2. تحضير محافظ يحمي مينا الأسنان',
          detail: 'تقنيات حديثة تحافظ على بنية السن الطبيعية وتحمي اللثة.',
        },
        {
          step: '3. التثبيت الدقيق والتلميع الماسي',
          detail: 'نتيجة فورية تمنحك ابتسامة مشرقة، طبيعية وطويلة الأمد.',
        },
      ],
      patientSuitability: 'المرضى الراغبون في تبييض الأسنان أو الحصول على ابتسامة متناسقة.',
    },
    {
      id: 'care',
      category: 'family',
      title: 'عناية الأسنان العامة',
      description: 'فحوصات دورية، تنظيف، حشوات، ورعاية وقائية لجميع أفراد الأسرة.',
      icon: 'tooth',
      duration: '30–45 دقيقة',
      comfortLevel: 'عناية لطيفة للأطفال والكبار',
      badge: 'رعاية شاملة للعائلة',
      highlights: [
        'إزالة الجير بالموجات فوق الصوتية وتلميع الأسنان',
        'علاج التسوس بالحشوات التجميلية الحديثة',
        'طب أسنان الأطفال الوقائي في أجواء مريحة',
      ],
      protocolSteps: [
        {
          step: '1. فحص شامل للأسنان واللثة',
          detail: 'الكشف المبكر عن التسوس والتهابات اللثة لكل فرد من أفراد العائلة.',
        },
        {
          step: '2. تنظيف الجير وتلميع المينا',
          detail: 'إزالة الرواسب والتصبغات بلطف تام مع تقوية المينا بالفلورايد.',
        },
        {
          step: '3. خطة وقاية عائلية مخصصة',
          detail: 'إرشادات عملية للحفاظ على صحة الفم والأسنان طوال العام.',
        },
      ],
      patientSuitability: 'الأطفال (من سن 4 سنوات)، البالغون وكبار السن في فاس.',
    },
    {
      id: 'extractions',
      category: 'surgery',
      title: 'خلع الأسنان',
      description: 'خلع أسنان بدون ألم يتم بعناية وتقنيات تخدير حديثة.',
      icon: 'minus',
      duration: '20–40 دقيقة',
      comfortLevel: 'تخدير فعّال يضمن راحة تامة',
      badge: 'خلع لطيف بدون ألم',
      highlights: [
        'خلع الأسنان البسيط والمعقد بدون ألم',
        'عناية خاصة ولطيفة لخلع الأسنان اللبنية للأطفال',
        'الحفاظ على عظم الفك للتركيبات المستقبلية',
      ],
      protocolSteps: [
        {
          step: '1. طمأنة المريض والتخدير الموضعي الكامل',
          detail: 'التأكد التام من فعالية التخدير قبل البدء بأي إجراء.',
        },
        {
          step: '2. خلع غير راضّ يحافظ على اللثة',
          detail: 'استخدام أدوات دقيقة تحمي اللثة والعظم المحيط بالسن.',
        },
        {
          step: '3. تعليمات العناية والمتابعة المباشرة',
          detail: 'إرشادات واضحة لسرعة الشفاء مع إمكانية التواصل المباشر مع الدكتور ياسين.',
        },
      ],
      patientSuitability: 'المرضى الذين يعانون من أسنان متضررة بشدة أو التهابات حادة.',
    },
    {
      id: 'prosthesis',
      category: 'surgery',
      title: 'تركيبات الأسنان',
      description: 'تاج وجسر وأطقم أسنان مصنوعة خصيصًا لاستعادة الوظيفة والجمال.',
      icon: 'tool',
      duration: '2–3 جلسات',
      comfortLevel: 'زيركون وسيراميك حيوي عالي الجودة',
      badge: 'استعادة الوظيفة والجمال',
      highlights: [
        'تيجان الزيركون والسيراميك الطبيعي (E-Max)',
        'جسور ثابتة لتعويض الأسنان المفقودة',
        'أطقم أسنان متحركة مريحة وعالية الثبات',
      ],
      protocolSteps: [
        {
          step: '1. دراسة الإطباق وأخذ المقاسات الدقيقة',
          detail: 'قياسات عالية الدقة لضمان راحة تامة أثناء المضغ والكلام.',
        },
        {
          step: '2. تركيبة مؤقتة تجميلية',
          detail: 'حماية السن والحفاظ على مظهر ابتسامتك خلال فترة تصنيع التركيبة.',
        },
        {
          step: '3. التثبيت النهائي والمطابقة اللونية',
          detail: 'تركيب متقن يطابق الأسنان الطبيعية في اللون والشفافية والمتانة.',
        },
      ],
      patientSuitability: 'المرضى الذين يرغبون في تعويض أسنان مفقودة أو تقوية أسنان معالجة.',
    },
    {
      id: 'orthodontics',
      category: 'family',
      title: 'علاج تقويم الأسنان',
      description: 'تقويم أسنان وأجهزة شفافة لتصحيح الأسنان وتعديل العضة.',
      icon: 'align-horizontal',
      duration: '30 دقيقة / زيارة',
      comfortLevel: 'تقويم تدريجي مريح وشفاف',
      badge: 'للأطفال والمراهقين والبالغين',
      highlights: [
        'القوالب الشفافة المتحركة (التقويم الشفاف)',
        'حاصرات التقويم الخزفية التجميلية والمعدنية الحديثة',
        'التقويم الوقائي المبكر للأطفال',
      ],
      protocolSteps: [
        {
          step: '1. تشخيص اصطفاف الأسنان وإطباق الفكين',
          detail: 'تحليل متكامل لازدحام الأسنان وتناسق الفكين والوجه.',
        },
        {
          step: '2. تركيب جهاز التقويم أو القوالب الشفافة',
          detail: 'خطة علاجية مخصصة تناسب عمر المريض ومتطلباته الجمالية.',
        },
        {
          step: '3. المتابعة الشهرية والتثبيت النهائي',
          detail: 'جلسات ضبط دورية لطيفة حتى الوصول للابتسامة المثالية وتثبيتها.',
        },
      ],
      patientSuitability: 'الأطفال (من 7 سنوات)، المراهقون والبالغون لتصحيح اصطفاف الأسنان.',
    },
  ],
};

export const ABOUT_CONTENT: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    intro: string;
    doctorBio: string;
    philosophyQuote: string;
    commitmentsTitle: string;
    commitments: string[];
    sterilizationTitle: string;
    sterilizationDesc: string;
    sterilizationSteps: Array<{ code: string; title: string; text: string }>;
    stats: Array<{ label: string; value: string; note: string }>;
  }
> = {
  en: {
    title: 'About the Clinic',
    subtitle: 'A Calm Mediterranean Sanctuary for Modern Dentistry in Fes',
    intro:
      'Cabinet Family Dental is led by Dr. Said Mohammed Yassine, a dedicated dental surgeon and cosmetic dentist serving families in Fes with modern, compassionate care.',
    doctorBio:
      'Dr. Yassine brings years of experience in dental surgery, prosthetics, and orthodontics, combining clinical excellence with a gentle, patient-first approach. Located in zouagha Haut, Fes, our clinic is designed to eliminate dental anxiety for both children and adults.',
    philosophyQuote:
      '“Every patient deserves clear explanations, painless anesthesia, and restorations crafted to last for years with natural beauty.”',
    commitmentsTitle: 'Our Commitment',
    commitments: [
      'Personalized treatment plans for every patient with transparent diagnostics',
      'High-quality biocompatible materials (Zirconia, E-Max) and modern anesthesia techniques',
      'Flexible scheduling Monday through Saturday (9:00 AM – 8:00 PM) to fit your busy life',
      'Dedicated emergency care slot every day for acute toothache or trauma',
    ],
    sterilizationTitle: 'Hospital-Grade Sterilization & Hygiene Protocol',
    sterilizationDesc:
      'Your safety is non-negotiable. Every instrument undergoes a strict 4-stage European Class-B Autoclave sterilization cycle.',
    sterilizationSteps: [
      {
        code: '01',
        title: 'Ultrasonic Decontamination',
        text: 'Immediate enzymatic immersion and ultrasonic bath cleaning after every patient.',
      },
      {
        code: '02',
        title: 'Individual Hermetic Sealing',
        text: 'Instruments are sealed in sterile dated pouches with chemical sterilization indicators.',
      },
      {
        code: '03',
        title: 'Class-B Vacuum Autoclave',
        text: '134°C fractionated vacuum steam sterilization eliminating 100% of pathogens.',
      },
      {
        code: '04',
        title: 'Chairside Single-Use Disposables',
        text: 'Pouches are opened in front of you; all cups, tips, and barriers are 100% single-use.',
      },
    ],
    stats: [
      { label: 'Years of Experience', value: '10+', note: 'Clinical & Surgical Practice' },
      { label: 'Happy Patients', value: '2,000+', note: 'Families Across Fes' },
      { label: 'Services', value: '6', note: 'Specialized Dental Pillars' },
    ],
  },
  fr: {
    title: 'Votre sourire, notre soin et notre engagement.',
    subtitle: 'Un sourire sain commence ici.',
    intro:
      'Au Cabinet Family Dental à Fès, nous plaçons la santé et le confort de votre famille au cœur de nos priorités. Sous la direction du Dr. Said Mohammed Yassine, nous offrons des soins modernes incluant la chirurgie orale, l’esthétique du sourire, les prothèses fixes, l’orthodontie et les soins pour enfants, dans une atmosphère accueillante et apaisante.',
    doctorBio:
      'Le Dr. Yassine possède plusieurs années d’expérience en chirurgie dentaire, prothèses et orthodontie, alliant excellence clinique et approche douce centrée sur le patient. Notre cabinet à zouagha Haut a été pensé pour offrir calme, écoute et sérénité aux enfants comme aux adultes.',
    philosophyQuote:
      '« Votre sourire, notre soin et notre engagement — Un sourire sain commence ici. »',
    commitmentsTitle: 'Notre Engagement',
    commitments: [
      'Plans de traitement personnalisés avec explications claires et transparentes',
      'Matériaux biocompatibles de haute qualité (Zircone, E-Max) et anesthésie moderne',
      "Horaires d'ouverture • 9h00-13h00 / 15h00-18h00     Samedi  9h00-13h00",
      'Prise en charge rapide des urgences dentaires le jour même',
    ],
    sterilizationTitle: 'Protocole d’Hygiène & Stérilisation Norme Européenne',
    sterilizationDesc:
      'Votre sécurité est notre priorité absolue. Chaque instrument suit une chaîne de stérilisation stricte par Autoclave Classe B.',
    sterilizationSteps: [
      {
        code: '01',
        title: 'Décontamination par Ultrasons',
        text: 'Immersion enzymatique immédiate et nettoyage par cuve à ultrasons après chaque soin.',
      },
      {
        code: '02',
        title: 'Mise sous Sachet Scellé',
        text: 'Conditionnement individuel hermétique avec témoins physico-chimiques de contrôle.',
      },
      {
        code: '03',
        title: 'Autoclave Classe B (134°C)',
        text: 'Cycle de stérilisation à vapeur d’eau sous vide fractionné certifié aux normes médicales.',
      },
      {
        code: '04',
        title: 'Traçabilité & Usage Unique',
        text: 'Ouverture des sachets stériles devant le patient et consommables 100% à usage unique.',
      },
    ],
    stats: [
      { label: 'Années d’expérience', value: '10+', note: 'Expertise Chirurgicale & Esthétique' },
      { label: 'Patients satisfaits', value: '2,000+', note: 'Familles accompagnées à Fès' },
      { label: 'Soins proposés', value: '6', note: 'Pôles d’excellence dentaire' },
    ],
  },
  ar: {
    title: 'ابتسامتكم، عنايتنا والتزامنا.',
    subtitle: 'ابتسامة صحية تبدأ من هنا.',
    intro:
      'في Cabinet Family Dental بفاس، نضع صحة وراحة عائلتكم في قلب اهتمامنا. تحت إشراف الدكتور سعيد محمد ياسين، نقدم رعاية حديثة تشمل جراحة الفم، تجميل الابتسامة، التركيبات الثابتة، تقويم الأسنان وعلاج الأطفال، في أجواء مريحة ومرحّبة.',
    doctorBio:
      'يجلب د. ياسين سنوات من الخبرة في جراحة الأسنان والتركيبات وتقويم الأسنان، ممزوجة بالتميز السريري ونهج لطيف يضع المريض أولًا. صُممت عيادتنا في فاس لتوفير الراحة والطمأنينة للأطفال والكبار على حد سواء.',
    philosophyQuote:
      '« ابتسامتكم، عنايتنا والتزامنا — ابتسامة صحية تبدأ من هنا. »',
    commitmentsTitle: 'التزامنا تجاه مرضانا',
    commitments: [
      'خطط علاجية مخصصة لكل مريض مع شرح مفصل وشفاف',
      'أجود المواد الحيوية (زيركون، سيراميك E-Max) وأحدث تقنيات التخدير بدون ألم',
      'أوقات العمل • 9h00-13h00 / 15h00-18h00     السبت  9h00-13h00',
      'استقبال الحالات المستعجلة وآلام الأسنان الحادة في نفس اليوم',
    ],
    sterilizationTitle: 'بروتوكول التعقيم الصارم وفق المعايير الأوروبية',
    sterilizationDesc:
      'سلامتكم أولويتنا القصوى. تخضع جميع الأدوات لدورة تعقيم متكاملة بأجهزة الأوتوكلاف من الفئة B.',
    sterilizationSteps: [
      {
        code: '01',
        title: 'التطهير بالموجات فوق الصوتية',
        text: 'غمر فوري في محاليل إنزيمية وتنظيف عميق بالموجات فوق الصوتية بعد كل مريض.',
      },
      {
        code: '02',
        title: 'التغليف الحراري المحكم',
        text: 'حفظ كل أداة في غلاف معقم فردي مزود بمؤشرات كيميائية للتأكد من كفاءة التعقيم.',
      },
      {
        code: '03',
        title: 'أوتوكلاف الفئة B (134 درجة)',
        text: 'تعقيم بالبخار المضغوط وتفريغ الهواء للقضاء التام على جميع البكتيريا والفيروسات.',
      },
      {
        code: '04',
        title: 'أدوات ذات استخدام واحد',
        text: 'تُفتح الأكياس المعقمة أمام المريض مع استخدام مستلزمات فردية لمرة واحدة فقط.',
      },
    ],
    stats: [
      { label: 'سنوات من الخبرة', value: '10+', note: 'في جراحة وتجميل الأسنان' },
      { label: 'مرضى سعداء', value: '2,000+', note: 'عائلة تثق بنا في فاس' },
      { label: 'خدمات', value: '6', note: 'تخصصات متكاملة' },
    ],
  },
};

export const CONTACT_CONTENT: Record<
  LanguageCode,
  {
    title: string;
    intro: string;
    bookLabel: string;
    sendLabel: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    serviceLabel: string;
    patientTypeLabel: string;
    timeSlotLabel: string;
    dateLabel: string;
    successTitle: string;
    success: string;
    patientTypes: Array<{ id: string; label: string }>;
    timeSlots: Array<{ id: string; label: string; hours: string }>;
  }
> = {
  en: {
    title: 'Contact Us',
    intro:
      'Have a question or need to schedule a visit? Get in touch with Cabinet Family Dental today.',
    bookLabel: 'Book Appointment',
    sendLabel: 'Send Message',
    namePlaceholder: 'Full name',
    phonePlaceholder: 'Phone number',
    emailPlaceholder: 'Email address',
    messagePlaceholder: 'How can we help you?',
    serviceLabel: 'Requested Dental Service',
    patientTypeLabel: 'Patient Profile',
    timeSlotLabel: 'Preferred Time Window',
    dateLabel: 'Preferred Date',
    successTitle: 'Appointment Request Confirmed',
    success:
      'Thank you! Your message has been sent. We will contact you shortly.',
    patientTypes: [
      { id: 'pediatric', label: 'Pédiatrie / Soins Enfants' },
      { id: 'consultation', label: 'Consultation Médicale' },
      { id: 'urgent', label: 'Urgence / Douleur' },
      { id: 'extraction', label: 'Extraction Dentaire' },
      { id: 'cleaning-endo', label: 'Détartrage, Restauration & Dévitalisation' },
      { id: 'prosthesis-fm', label: 'Prothèse Dentaire : Fixe / Mobile' },
    ],
    timeSlots: [
      { id: 'morning', label: 'Morning', hours: '09:00 – 12:30' },
      { id: 'afternoon', label: 'Afternoon', hours: '14:00 – 17:00' },
      { id: 'evening', label: 'Evening', hours: '17:00 – 20:00' },
    ],
  },
  fr: {
    title: 'Contactez-nous',
    intro:
      'Une question ou besoin de prendre rendez-vous ? Contactez le Cabinet Family Dental aujourd’hui.',
    bookLabel: 'Prendre Rendez-vous',
    sendLabel: 'Envoyer le message',
    namePlaceholder: 'Nom complet',
    phonePlaceholder: 'Numéro de téléphone',
    emailPlaceholder: 'Adresse e-mail',
    messagePlaceholder: 'Comment pouvons-nous vous aider ?',
    serviceLabel: 'Soin dentaire souhaité',
    patientTypeLabel: 'Motif / Type de Soin',
    timeSlotLabel: 'Créneau horaire préféré',
    dateLabel: 'Date souhaitée',
    successTitle: 'Demande de Rendez-vous Enregistrée',
    success:
      'Merci ! Votre message a été envoyé. Nous vous contacterons bientôt.',
    patientTypes: [
      { id: 'pediatric', label: 'طب الأطفال • Pédiatrie' },
      { id: 'consultation', label: 'استشارة طبي • Consultation' },
      { id: 'urgent', label: 'حالة طارئة / أو ألم • Urgence' },
      { id: 'extraction', label: 'قلع الأسنان • Extraction' },
      { id: 'cleaning-endo', label: 'تنظيف الأسنان و ترميمه و إزالة عصب' },
      { id: 'prosthesis-fm', label: 'تركب الأسنان: فيكس موبيل • Fixe / Mobile' },
    ],
    timeSlots: [
      { id: 'morning', label: 'Matin (Lun–Ven)', hours: '9h00-13h00' },
      { id: 'afternoon', label: 'Après-midi (Lun–Ven)', hours: '15h00-18h00' },
      { id: 'saturday', label: 'Samedi', hours: '9h00-13h00' },
    ],
  },
  ar: {
    title: 'الاتصال بنا',
    intro: 'لديك سؤال أو تحتاج لتحديد موعد؟ تواصل مع عيادة فاميلي دنتال اليوم.',
    bookLabel: 'احجز موعدًا',
    sendLabel: 'إرسال الرسالة',
    namePlaceholder: 'الاسم الكامل',
    phonePlaceholder: 'رقم الهاتف',
    emailPlaceholder: 'البريد الإلكتروني',
    messagePlaceholder: 'كيف يمكننا مساعدتك؟',
    serviceLabel: 'الخدمة المطلوبة',
    patientTypeLabel: 'نوع العلاج / الاستشارة',
    timeSlotLabel: 'الفترة المفضلة',
    dateLabel: 'التاريخ المفضل',
    successTitle: 'تم تأكيد طلب الموعد بنجاح',
    success: 'شكرًا لك! تم إرسال رسالتك. سنتواصل معك قريبًا.',
    patientTypes: [
      { id: 'pediatric', label: 'طب الأطفال' },
      { id: 'consultation', label: 'استشارة طبي' },
      { id: 'urgent', label: 'حالة طارئة / أو ألم' },
      { id: 'extraction', label: 'قلع الأسنان' },
      { id: 'cleaning-endo', label: 'تنظيف الأسنان و ترميمه و إزالة عصب' },
      { id: 'prosthesis-fm', label: 'تركب الأسنان: فيكس موبيل' },
    ],
    timeSlots: [
      { id: 'morning', label: 'الصباح (الاثنين–الجمعة)', hours: '9h00-13h00' },
      { id: 'afternoon', label: 'بعد الظهر (الاثنين–الجمعة)', hours: '15h00-18h00' },
      { id: 'saturday', label: 'السبت', hours: '9h00-13h00' },
    ],
  },
};

export const FOOTER_CONTENT: Record<
  LanguageCode,
  {
    tagline: string;
    rights: string;
    locationHeading: string;
    hoursHeading: string;
    contactHeading: string;
    emergencyNote: string;
  }
> = {
  en: {
    tagline: 'Expert dental care for the whole family in Fes.',
    rights:
      '© 2026 Cabinet Family Dental - Dr. Said Mohammed Yassine. All rights reserved.',
    locationHeading: 'Location',
    hoursHeading: 'Hours',
    contactHeading: 'Contact',
    emergencyNote: 'Emergency care available',
  },
  fr: {
    tagline: 'Des soins dentaires experts pour toute la famille à Fès.',
    rights:
      '© 2026 Cabinet Family Dental - Dr. Said Mohammed Yassine. Tous droits réservés.',
    locationHeading: 'Adresse',
    hoursHeading: 'Horaires',
    contactHeading: 'Contact',
    emergencyNote: 'Urgences dentaires prises en charge',
  },
  ar: {
    tagline: 'رعاية أسنان متخصصة لجميع أفراد الأسرة في فاس.',
    rights:
      'جميع الحقوق محفوظة 2026 © عيادة فاميلي دنتال - د. سعيد محمد ياسين.',
    locationHeading: 'العنوان',
    hoursHeading: 'أوقات العمل',
    contactHeading: 'التواصل',
    emergencyNote: 'رعاية الحالات المستعجلة متوفرة',
  },
};

export interface TriageOption {
  id: string;
  serviceId: string;
  label: Record<LanguageCode, string>;
  symptomDesc: Record<LanguageCode, string>;
  recommendation: Record<LanguageCode, string>;
  estimatedDuration: Record<LanguageCode, string>;
  urgencyBadge: Record<LanguageCode, string>;
}

export const TRIAGE_OPTIONS: TriageOption[] = [
  {
    id: 'pain-wisdom',
    serviceId: 'surgery',
    label: {
      en: 'Toothache or Wisdom Tooth Pain',
      fr: 'Douleur dentaire ou Dent de sagesse',
      ar: 'ألم الأسنان أو ضرس العقل',
    },
    symptomDesc: {
      en: 'Throbbing pain, swollen gums, or impacted wisdom tooth pressure',
      fr: 'Douleur aiguë, gencive enflée ou poussée de dent de sagesse',
      ar: 'ألم نابض، انتفاخ اللثة أو ضغط ضرس العقل',
    },
    recommendation: {
      en: 'Priority Surgical & Diagnostic Consultation with digital X-ray and immediate soothing local anesthesia.',
      fr: 'Consultation prioritaire de Chirurgie Dentaire avec radiographie et soulagement immédiat sous anesthésie douce.',
      ar: 'استشارة جراحية وتشخيصية عاجلة مع تصوير إشعاعي وتسكين فوري للألم بالتخدير الموضعي اللطيف.',
    },
    estimatedDuration: {
      en: '30–45 min (Same-day priority slot available)',
      fr: '30–45 min (Créneau d’urgence le jour même)',
      ar: '30–45 دقيقة (أولوية في نفس اليوم)',
    },
    urgencyBadge: {
      en: 'Priority Relief Protocol',
      fr: 'Protocole Soulagement Rapide',
      ar: 'بروتوكول التسكين السريع',
    },
  },
  {
    id: 'smile-makeover',
    serviceId: 'cosmetic',
    label: {
      en: 'Teeth Whitening or Veneers (Smile Makeover)',
      fr: 'Blanchiment ou Facettes (Esthétique du Sourire)',
      ar: 'تبييض الأسنان أو الفينير (تجميل الابتسامة)',
    },
    symptomDesc: {
      en: 'Stained teeth, chipped enamel, or desire for a radiant natural smile',
      fr: 'Dents ternes, ébréchées ou souhait d’un sourire éclatant et harmonieux',
      ar: 'تصبغات الأسنان، عدم تناسق الشكل أو الرغبة في ابتسامة مشرقة',
    },
    recommendation: {
      en: 'Aesthetic Smile Assessment with VITA shade matching, ultrasonic polishing, and E-Max veneer or LED whitening plan.',
      fr: 'Bilan Esthétique complet avec choix de teinte VITA, aéropolissage et plan de blanchiment clinique ou facettes E-Max.',
      ar: 'تقييم تجميلي شامل مع تحديد درجة البياض الطبيعية وخطة تبييض بالليزر أو عدسات E-Max الخزفية.',
    },
    estimatedDuration: {
      en: '45–60 min initial aesthetic consultation',
      fr: '45–60 min pour le bilan esthétique',
      ar: '45–60 دقيقة لجلسة التقييم التجميلي',
    },
    urgencyBadge: {
      en: 'Signature Aesthetic Care',
      fr: 'Soin Esthétique sur Mesure',
      ar: 'عناية تجميلية مخصصة',
    },
  },
  {
    id: 'missing-crown',
    serviceId: 'prosthesis',
    label: {
      en: 'Broken Tooth, Crown or Missing Tooth',
      fr: 'Dent cassée, Couronne ou Dent manquante',
      ar: 'سن مكسور، تاج أو تعويض سن مفقود',
    },
    symptomDesc: {
      en: 'Need to replace a missing tooth or protect a fragile tooth with Zirconia',
      fr: 'Remplacement d’une dent absente ou pose de couronne Zircone / bridge',
      ar: 'الحاجة لتعويض سن مفقود أو حماية سن ضعيف بتاج الزيركون',
    },
    recommendation: {
      en: 'Prosthetic Rehabilitation Study for custom biocompatible Zirconia crown or fixed ceramic bridge.',
      fr: 'Étude prothétique sur mesure pour couronne en Zircone monolithique ou bridge céramique fixe.',
      ar: 'دراسة تعويضية دقيقة لتصميم تاج زيركون حيوي أو جسر خزفي ثابت يطابق أسنانك الطبيعية.',
    },
    estimatedDuration: {
      en: '45 min (Includes provisional restoration plan)',
      fr: '45 min (Avec solution provisoire esthétique)',
      ar: '45 دقيقة (تشمل خطة التركيبة المؤقتة)',
    },
    urgencyBadge: {
      en: 'Restorative Precision',
      fr: 'Réhabilitation Durable',
      ar: 'تعويض متقن ومستدام',
    },
  },
  {
    id: 'braces-aligners',
    serviceId: 'orthodontics',
    label: {
      en: 'Braces or Clear Aligners (Teeth Alignment)',
      fr: 'Appareil Dentaire ou Gouttières Transparentes',
      ar: 'تقويم الأسنان أو القوالب الشفافة',
    },
    symptomDesc: {
      en: 'Crowded teeth, gaps, or bite alignment for children, teens, or adults',
      fr: 'Chevauchement dentaire, espaces ou correction de l’occlusion (enfant/adulte)',
      ar: 'ازدحام الأسنان، الفراغات أو تعديل الإطباق للأطفال والبالغين',
    },
    recommendation: {
      en: 'Orthodontic Alignment Evaluation comparing clear removable aligners and high-comfort ceramic/metal braces.',
      fr: 'Bilan Orthodontique personnalisé comparant gouttières transparentes et appareils multi-attaches.',
      ar: 'فحص تقويم شامل للمقارنة بين القوالب الشفافة المتحركة وأجهزة التقويم الحديثة.',
    },
    estimatedDuration: {
      en: '40 min orthodontic diagnostic session',
      fr: '40 min pour le diagnostic orthodontique',
      ar: '40 دقيقة لجلسة تشخيص التقويم',
    },
    urgencyBadge: {
      en: 'Orthodontic Harmony',
      fr: 'Alignement & Occlusion',
      ar: 'تناسق واصطفاف مثالي',
    },
  },
  {
    id: 'family-checkup',
    serviceId: 'care',
    label: {
      en: 'Routine Check-up, Scaling & Family Care',
      fr: 'Contrôle, Détartrage & Soins Enfants / Famille',
      ar: 'فحص دوري، تنظيف الجير ورعاية أسنان العائلة',
    },
    symptomDesc: {
      en: 'Preventive check-up, tartar cleaning, cavity filling, or child’s visit',
      fr: 'Visite préventive, détartrage ultrasonique, soin de carie ou suivi enfant',
      ar: 'فحص وقائي، إزالة الجير بالموجات فوق الصوتية، علاج التسوس أو فحص الأطفال',
    },
    recommendation: {
      en: 'Complete Family Oral Check-up & Gentle Ultrasonic Scaling with painless caries prevention.',
      fr: 'Bilan bucco-dentaire complet et détartrage doux aux ultrasons avec prévention des caries.',
      ar: 'فحص شامل للأسنان واللثة مع تنظيف لطيف للجير بالموجات فوق الصوتية ووقاية من التسوس.',
    },
    estimatedDuration: {
      en: '30–40 min gentle preventive session',
      fr: '30–40 min en toute douceur',
      ar: '30–40 دقيقة بعناية لطيفة',
    },
    urgencyBadge: {
      en: 'Family Prevention',
      fr: 'Prévention & Douceur',
      ar: 'وقاية عائلية شاملة',
    },
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  neighborhood: string;
  service: Record<LanguageCode, string>;
  quote: Record<LanguageCode, string>;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Karim Benjelloun',
    neighborhood: 'Fès — Route d’Imouzzer',
    service: {
      en: 'Wisdom Tooth Surgery',
      fr: 'Chirurgie Dent de Sagesse',
      ar: 'جراحة ضرس العقل',
    },
    quote: {
      en: 'I was very anxious about removing my impacted wisdom tooth, but Dr. Said Mohammed Yassine was extraordinarily gentle. Zero pain during the anesthesia and a very clean, reassuring clinic in zouagha Haut.',
      fr: 'J’appréhendais beaucoup l’extraction de ma dent de sagesse, mais le Dr. Said Mohammed Yassine a été d’une douceur remarquable. Aucune douleur et une hygiène irréprochable au cabinet.',
      ar: 'كنت قلقاً جداً بشأن خلع ضرس العقل، لكن الدكتور سعيد محمد ياسين كان لطيفاً ومحترفاً للغاية. لم أشعر بأي ألم والعيادة في زيوغة العليا نظيفة ومريحة جداً.',
    },
    rating: 5,
  },
  {
    id: 't2',
    name: 'Salma El Idrissi',
    neighborhood: 'Fès — zouagha Haut',
    service: {
      en: 'Cosmetic Dentistry & Veneers',
      fr: 'Esthétique Dentaire & Facettes',
      ar: 'تجميل الأسنان والعدسات الخزفية',
    },
    quote: {
      en: 'Dr. Yassine transformed my smile with natural-looking ceramic veneers and whitening. He took the time to choose a shade that looks completely authentic and harmonious.',
      fr: 'Le Dr. Yassine a sublimé mon sourire avec un résultat très naturel. Il prend vraiment le temps d’écouter et de conseiller la teinte parfaite sans jamais forcer.',
      ar: 'غير الدكتور ياسين ابتسامتي بشكل رائع وطبيعي جداً. يأخذ وقته في الاستماع واختيار درجة اللون المناسبة التي تبدو طبيعية ومتناسقة.',
    },
    rating: 5,
  },
  {
    id: 't3',
    name: 'Meryem & Youssef Tazi',
    neighborhood: 'Fès — Narjiss',
    service: {
      en: 'Family Care & Pediatric Orthodontics',
      fr: 'Soins Familiaux & Orthodontie Enfant',
      ar: 'رعاية الأسرة وتقويم أسنان الأطفال',
    },
    quote: {
      en: 'Our whole family visits Cabinet Family Dental. My 9-year-old son actually looks forward to his orthodontic check-ups because Dr. Yassine explains everything with patience and warmth.',
      fr: 'Toute notre famille est suivie au Cabinet Family Dental. Mon fils de 9 ans vient sans aucune peur pour son orthodontie grâce à la patience et la gentillesse du docteur.',
      ar: 'عائلتنا كلها تتابع لدى عيادة فاميلي دنتال. ابني البالغ 9 سنوات يذهب لموعد التقويم بكل سعادة واطمئنان بفضل صبر الدكتور ياسين وأسلوبه اللطيف.',
    },
    rating: 5,
  },
];
