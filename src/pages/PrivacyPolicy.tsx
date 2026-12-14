import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Database,
  UserCheck,
  FileText,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { CLINIC_INFO, type LanguageCode } from '../lib/clinicData';

interface PrivacyPolicyProps {
  lang: LanguageCode;
}

const PRIVACY_SECTIONS: Record<
  LanguageCode,
  {
    badge: string;
    title: string;
    lastUpdated: string;
    intro: string;
    lawBannerTitle: string;
    lawBannerText: string;
    sections: Array<{
      id: string;
      title: string;
      content: string;
      bullets?: string[];
    }>;
    contactTitle: string;
    contactText: string;
  }
> = {
  ar: {
    badge: 'حماية البيانات والسر المهني الطبي',
    title: 'سياسة الخصوصية وحماية المعطيات الشخصية',
    lastUpdated: 'آخر تحديث: ديسمبر 2026',
    intro:
      'تلتزم عيادة فاميلي دنتال (Cabinet Family Dental) بإدارة الدكتور سعيد محمد ياسين في زيوغة العليا بفاس بحماية خصوصية المرضى والزوار، والحفاظ على السرية التامة لجميع المعلومات الشخصية والطبية التي تتم مشاركتها عبر موقعنا الإلكتروني أو أثناء حجز المواعيد.',
    lawBannerTitle: 'الامتثال للقانون المغربي رقم 09-08 والسر المهني الطبي',
    lawBannerText:
      'تتم معالجة كافة المعطيات الشخصية وفقاً لمقتضيات القانون رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي بالمملكة المغربية، ومعايير أخلاقيات مهنة طب وجراحة الأسنان.',
    sections: [
      {
        id: '1',
        title: '1. المعطيات الشخصية التي نجمعها',
        content:
          'عند استخدامكم لاستمارة حجز المواعيد أو التواصل معنا عبر الموقع، نجمع فقط المعلومات الضرورية لتنظيم زيارتكم الطبية:',
        bullets: [
          'الاسم الكامل للمريض ونوع العلاج المطلوب (طب الأطفال، استشارة طبي، حالة طارئة / أو ألم، قلع الأسنان، تنظيف الأسنان و ترميمه و إزالة عصب، تركب الأسنان: فيكس موبيل).',
          'رقم الهاتف والبريد الإلكتروني للتواصل لتأكيد الموعد أو التذكير به.',
          'نوع الخدمة الطبية المطلوبة (جراحة الأسنان، تجميل الأسنان، العلاج العام، الخلع، التركيبات، أو التقويم) والفترة الزمنية المفضلة.',
          'الملاحظات الاختيارية التي يكتبها المريض حول الأعراض أو الاستفسارات الأولية.',
        ],
      },
      {
        id: '2',
        title: '2. الغرض من جمع واستخدام البيانات',
        content:
          'تُستخدم البيانات التي يقدمها المريض حصرياً للأغراض الطبية والتنظيمية الخاصة بالعيادة:',
        bullets: [
          'جدولة وتأكيد مواعيد الاستشارات والعلاج في عيادة الدكتور سعيد محمد ياسين بفاس.',
          'التواصل المباشر معكم عبر الهاتف أو تطبيق واتساب لتأكيد الموعد أو في حال وجود تغيير في التوقيت.',
          'تحضير ملف الاستقبال الأولي لتوفير رعاية سريعة ومخصصة، خاصة في الحالات المستعجلة.',
          'عدم استخدام بياناتكم لأي أغراض إعلانية خارجية أو رسائل غير مرغوب فيها.',
        ],
      },
      {
        id: '3',
        title: '3. أمن وسرية البيانات',
        content:
          'نعتمد إجراءات تقنية وتنظيمية صارمة لحماية بيانات المرضى من الوصول غير المصرح به أو التعديل أو الفقدان:',
        bullets: [
          'يتم حفظ طلبات المواعيد بشكل مشفر وآمن ومحمية ببروتوكول التشفير (SSL/TLS).',
          'يقتصر الاطلاع على بيانات المواعيد على الدكتور سعيد محمد ياسين وفريق الاستقبال المخول بالعيادة الملزمين بالسر المهني.',
          'لا نقوم ببيع أو تأجير أو مشاركة بيانات المرضى مع أي جهات تجارية أو أطراف ثالثة تحت أي ظرف.',
        ],
      },
      {
        id: '4',
        title: '4. ملفات تعريف الارتباط (Cookies) والتخزين المحلي',
        content:
          'يستخدم موقع العيادة التخزين المحلي للمتصفح فقط لحفظ لغة التصفح المفضلة لديكم (العربية، الفرنسية، أو الإنجليزية) وتسهيل تجربة حجز الموعد، دون استخدام أي أدوات تتبع إعلانية خارجية.',
      },
      {
        id: '5',
        title: '5. حقوق المريض (الولوج، التصحيح والحذف)',
        content:
          'طبقاً للقانون 09-08، يتمتع كل مريض بحقوق كاملة على معطياته الشخصية:',
        bullets: [
          'الحق في الاطلاع على المعطيات المسجلة الخاصة بموعدكم.',
          'الحق في طلب تعديل أو تصحيح أي معلومات غير دقيقة.',
          'الحق في طلب مسح وحذف بيانات الموعد نهائياً من قاعدة بيانات الموقع في أي وقت.',
        ],
      },
    ],
    contactTitle: 'التواصل بخصوص سياسة الخصوصية وحماية البيانات',
    contactText:
      'لأي استفسار حول سياسة الخصوصية أو لطلب تعديل أو حذف بياناتكم الشخصية، يمكنكم التواصل مباشرة مع إدارة عيادة فاميلي دنتال — د. سعيد محمد ياسين:',
  },
  fr: {
    badge: 'Protection des Données & Secret Médical',
    title: 'Politique de Confidentialité & Protection des Données',
    lastUpdated: 'Dernière mise à jour : Décembre 2026',
    intro:
      'Le Cabinet Family Dental, dirigé par le Dr. Said Mohammed Yassine à zouagha Haut (Fès, Maroc), accorde une importance primordiale à la confidentialité et à la sécurité des informations personnelles et médicales de ses patients.',
    lawBannerTitle: 'Conformité à la Loi Marocaine n° 09-08 & Secret Médical',
    lawBannerText:
      'Le traitement des données personnelles collectées sur ce site s’effectue dans le strict respect de la loi n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel au Maroc et du secret professionnel médical.',
    sections: [
      {
        id: '1',
        title: '1. Données personnelles collectées',
        content:
          'Lors de votre demande de rendez-vous ou de contact sur notre site, nous collectons uniquement les données strictement nécessaires à votre prise en charge :',
        bullets: [
          'Nom complet et profil du patient (adulte, enfant, famille ou urgence dentaire).',
          'Numéro de téléphone et adresse e-mail pour la confirmation et le suivi du rendez-vous.',
          'Spécialité dentaire souhaitée (chirurgie, esthétique, soins généraux, extraction, prothèse ou orthodontie) et créneau horaire.',
          'Message ou précisions cliniques communiqués volontairement par le patient.',
        ],
      },
      {
        id: '2',
        title: '2. Finalités de l’utilisation des données',
        content:
          'Vos informations sont utilisées exclusivement au sein du Cabinet Family Dental pour :',
        bullets: [
          'Planifier, confirmer et gérer vos rendez-vous avec le Dr. Said Mohammed Yassine.',
          'Vous contacter par téléphone ou WhatsApp pour confirmer votre créneau ou répondre à une urgence.',
          'Préparer votre accueil clinique en toute sérénité à Fès.',
          'Aucune donnée n’est utilisée à des fins de prospection commerciale.',
        ],
      },
      {
        id: '3',
        title: '3. Sécurité & Protection des Données',
        content:
          'Nous mettons en œuvre des mesures de sécurité techniques rigoureuses pour protéger vos informations :',
        bullets: [
          'Les demandes de rendez-vous sont transmises via une connexion chiffrée (HTTPS/TLS) et stockées de manière sécurisée.',
          'L’accès aux données est strictement réservé au Dr. Said Mohammed Yassine et au secrétariat médical du cabinet, soumis au secret professionnel.',
          'Vos données ne sont jamais vendues, cédées ou partagées avec des tiers.',
        ],
      },
      {
        id: '4',
        title: '4. Préférences de navigation (Stockage local)',
        content:
          'Ce site utilise uniquement le stockage local technique pour mémoriser votre choix de langue (Français, Arabe ou Anglais) et améliorer votre confort de navigation, sans traceurs publicitaires tiers.',
      },
      {
        id: '5',
        title: '5. Vos Droits (Accès, Rectification & Suppression)',
        content:
          'Conformément à la loi 09-08, vous disposez à tout moment des droits suivants :',
        bullets: [
          'Droit d’accès aux informations vous concernant enregistrées lors d’une prise de rendez-vous.',
          'Droit de rectification pour corriger ou mettre à jour vos coordonnées.',
          'Droit d’opposition et de suppression définitive de vos données sur simple demande auprès du cabinet.',
        ],
      },
    ],
    contactTitle: 'Contact & Exercice de vos Droits',
    contactText:
      'Pour toute question relative à cette politique de confidentialité ou pour demander la modification ou la suppression de vos données, contactez directement le Cabinet Family Dental :',
  },
  en: {
    badge: 'Data Protection & Medical Confidentiality',
    title: 'Privacy Policy & Personal Data Protection',
    lastUpdated: 'Last Updated: December 2026',
    intro:
      'Cabinet Family Dental, led by Dr. Said Mohammed Yassine in zouagha Haut, Fes, Morocco, is committed to protecting the privacy, confidentiality, and security of all personal and health-related information shared by our patients and website visitors.',
    lawBannerTitle: 'Moroccan Law No. 09-08 & Medical Secrecy Compliance',
    lawBannerText:
      'All personal data collected through this website is processed in strict compliance with Moroccan Law No. 09-08 relating to the protection of individuals with regard to the processing of personal data, as well as dental medical ethics.',
    sections: [
      {
        id: '1',
        title: '1. Information We Collect',
        content:
          'When you book an appointment or contact us through our website, we collect only the information required to organize your dental visit:',
        bullets: [
          'Full name and patient category (adult, child/pediatric, family visit, or urgent care).',
          'Phone number and email address to confirm and manage your appointment.',
          'Selected dental service (Dental Surgery, Cosmetic Dentistry, General Care, Extractions, Prosthetics, or Orthodontics) and preferred time window.',
          'Any optional notes or symptom descriptions you choose to share.',
        ],
      },
      {
        id: '2',
        title: '2. How We Use Your Information',
        content:
          'Your personal data is used exclusively by Cabinet Family Dental for clinical and administrative purposes:',
        bullets: [
          'Scheduling, confirming, and managing your dental appointments in Fes.',
          'Contacting you via phone or WhatsApp regarding your appointment or urgent dental care.',
          'Preparing your chairside consultation with Dr. Said Mohammed Yassine.',
          'We never use your information for unsolicited third-party marketing.',
        ],
      },
      {
        id: '3',
        title: '3. Data Security & Protection',
        content:
          'We implement strict technical and organizational safeguards to protect patient records:',
        bullets: [
          'Appointment requests are transmitted over encrypted HTTPS/TLS connections and stored securely.',
          'Access to appointment records is strictly restricted to Dr. Said Mohammed Yassine and authorized clinic staff bound by medical confidentiality.',
          'We never sell, rent, or share your personal information with third parties.',
        ],
      },
      {
        id: '4',
        title: '4. Cookies & Local Preferences',
        content:
          'Our website uses minimal local browser storage solely to remember your preferred language (English, French, or Arabic) and streamline your appointment booking experience, without any third-party advertising trackers.',
      },
      {
        id: '5',
        title: '5. Your Patient Rights (Access, Correction & Deletion)',
        content:
          'In accordance with Law No. 09-08, every patient has the right to:',
        bullets: [
          'Request access to the personal appointment data we hold about you.',
          'Request correction or updates to your contact details or appointment notes.',
          'Request permanent deletion of your appointment data from our database at any time.',
        ],
      },
    ],
    contactTitle: 'Privacy Inquiries & Data Requests',
    contactText:
      'For any questions regarding this Privacy Policy or to exercise your right to access, modify, or delete your personal data, please contact Cabinet Family Dental directly:',
  },
};

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ lang }) => {
  const data = PRIVACY_SECTIONS[lang];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0F9FF] border border-[#D8EEF8] text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#14B8A6]" />
          {data.badge}
        </span>
        <h1 className="font-display-serif text-3xl sm:text-5xl text-[#0F2942]">
          {data.title}
        </h1>
        <p className="text-xs font-mono-tabular font-semibold text-[#64829A]">
          {data.lastUpdated} • {CLINIC_INFO.name} ({CLINIC_INFO.doctor[lang]})
        </p>
        <p className="text-sm sm:text-base text-[#3B5B76] max-w-3xl mx-auto leading-relaxed pt-2">
          {data.intro}
        </p>
      </div>

      {/* Law 09-08 & Medical Secrecy Highlight Banner */}
      <div className="rounded-3xl border border-[#BAE6FD] bg-gradient-to-r from-[#F0F9FF] via-[#E0F2FE]/60 to-[#ECFEFF] p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#0EA5E9] text-white flex items-center justify-center shrink-0 shadow-xs">
          <Lock className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-[#0F2942]">
            {data.lawBannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#3B5B76] leading-relaxed">
            {data.lawBannerText}
          </p>
        </div>
      </div>

      {/* Policy Sections */}
      <div className="space-y-6">
        {data.sections.map((sec, idx) => {
          const icons = [FileText, UserCheck, Database, Lock, ShieldCheck];
          const IconComp = icons[idx % icons.length];
          return (
            <div
              key={sec.id}
              className="rounded-3xl border border-[#D8EEF8] bg-white p-6 sm:p-8 shadow-2xs space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] border border-[#D8EEF8] flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F2942]">
                  {sec.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#3B5B76] leading-relaxed">
                {sec.content}
              </p>

              {sec.bullets && (
                <ul className="space-y-2.5 pt-1">
                  {sec.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F2942]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#F0F9FF] text-[#14B8A6] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Box for Privacy Inquiries */}
      <div className="rounded-3xl border border-[#D8EEF8] bg-[#F0F9FF] p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <h3 className="text-lg sm:text-xl font-bold text-[#0F2942]">
            {data.contactTitle}
          </h3>
          <p className="text-xs sm:text-sm text-[#3B5B76] leading-relaxed">
            {data.contactText}
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[#D8EEF8] flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0F2942]">{CLINIC_INFO.name}</p>
              <p className="text-[#3B5B76] mt-0.5">{CLINIC_INFO.address[lang]}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#D8EEF8] flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0F2942]">
                {lang === 'ar' ? 'الهاتف' : lang === 'fr' ? 'Téléphone' : 'Phone'}
              </p>
              <a
                href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                className="block font-mono-tabular font-semibold text-[#0EA5E9] hover:underline mt-0.5"
              >
                {CLINIC_INFO.phones[0]}
              </a>
              <a
                href={`tel:${CLINIC_INFO.phoneClean[1]}`}
                className="block font-mono-tabular font-semibold text-[#0EA5E9] hover:underline"
              >
                {CLINIC_INFO.phones[1]}
              </a>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#D8EEF8] flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0F2942]">Email</p>
              <a
                href={`mailto:${CLINIC_INFO.email[lang]}`}
                className="block font-semibold text-[#0EA5E9] hover:underline mt-0.5 break-all"
              >
                {CLINIC_INFO.email[lang]}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0EA5E9] text-white text-xs sm:text-sm font-semibold hover:bg-[#0284C7] transition-colors"
          >
            {lang === 'ar'
              ? 'العودة إلى صفحة الاتصال وحجز الموعد'
              : lang === 'fr'
              ? 'Retour à la page Contact & Rendez-vous'
              : 'Back to Contact & Appointment Booking'}
          </Link>
        </div>
      </div>
    </section>
  );
};
