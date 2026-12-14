import React from 'react';
import { MapPin, Phone, Clock, Mail, Navigation, ShieldAlert } from 'lucide-react';
import {
  CLINIC_INFO,
  CONTACT_CONTENT,
  type LanguageCode,
} from '../lib/clinicData';
import { AppointmentForm } from '../components/AppointmentForm';

interface ContactPageProps {
  lang: LanguageCode;
}

export const Contact: React.FC<ContactPageProps> = ({ lang }) => {
  const content = CONTACT_CONTENT[lang];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-14">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#F0F9FF] border border-[#D8EEF8] text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-3">
          {CLINIC_INFO.neighborhood[lang]}
        </span>
        <h1 className="font-display-serif text-3xl sm:text-5xl text-[#0F2942] mb-3">
          {content.title}
        </h1>
        <p className="text-[#3B5B76] leading-relaxed text-base sm:text-lg">
          {content.intro}
        </p>
      </div>

      {/* Main 2-Column Split: Visit Us Details + Appointment Form */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left 5 Columns: Visit Us & Architectural Map Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-[#D8EEF8] bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              {lang === 'fr' ? 'Nous Rendre Visite' : lang === 'ar' ? 'تفضل بزيارتنا' : 'Visit Us'}
            </h2>

            <div className="space-y-5">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#D8EEF8] flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#0F2942] text-sm">
                    {lang === 'fr' ? 'Adresse du Cabinet' : lang === 'ar' ? 'عنوان العيادة' : 'Clinic Address'}
                  </p>
                  <p className="text-[#3B5B76] text-sm mt-0.5">
                    {CLINIC_INFO.address[lang]}
                  </p>
                </div>
              </div>

              {/* Phones */}
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#D8EEF8] flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#0F2942] text-sm">
                    {lang === 'fr' ? 'Téléphone & Urgences' : lang === 'ar' ? 'الهاتف والطوارئ' : 'Phone'}
                  </p>
                  <div className="text-sm mt-0.5 space-y-1 font-mono-tabular">
                    <div>
                      <a
                        href={`tel:${CLINIC_INFO.phoneClean[0]}`}
                        className="text-[#0EA5E9] hover:underline font-bold"
                      >
                        {CLINIC_INFO.phones[0]}
                      </a>
                      <span className="text-xs text-[#64829A] ms-2">(Fixe Cabinet)</span>
                    </div>
                    <div>
                      <a
                        href={`tel:${CLINIC_INFO.phoneClean[1]}`}
                        className="text-[#0EA5E9] hover:underline font-bold"
                      >
                        {CLINIC_INFO.phones[1]}
                      </a>
                      <span className="text-xs text-[#64829A] ms-2">(Mobile / WhatsApp)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#D8EEF8] flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#0F2942] text-sm">
                    {lang === 'fr' ? 'Horaires d’Ouverture' : lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
                  </p>
                  <p className="text-[#3B5B76] text-sm mt-0.5">
                    {CLINIC_INFO.hours[lang]}
                  </p>
                  <p className="text-xs text-[#64829A] mt-0.5">
                    {CLINIC_INFO.sundayHours[lang]}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#D8EEF8] flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#0F2942] text-sm">Email</p>
                  <p className="text-sm mt-0.5">
                    <a
                      href={`mailto:${CLINIC_INFO.email[lang]}`}
                      className="text-[#0EA5E9] hover:underline font-semibold"
                    >
                      {CLINIC_INFO.email[lang]}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Map Visual Card for zouagha Haut, Fès */}
            <div className="rounded-2xl overflow-hidden border border-[#BAE6FD] bg-[#F0F9FF] shadow-xs">
              <div className="relative">
                <iframe
                  title="Google Maps Localisation - Cabinet Family Dental Fès"
                  src="https://maps.google.com/maps?q=Zouagha%20Haut%2C%20Fes%2C%20Morocco&t=m&z=15&output=embed&iwloc=near"
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                    1er étage, App 2, N° 56,zouagha Haut, Fès
                  </span>
                  <span className="text-xs font-mono-tabular text-[#64829A]">
                    34.033° N, 4.999° W
                  </span>
                </div>
                <p className="text-xs text-[#3B5B76] leading-relaxed">
                  {lang === 'fr'
                    ? 'Accès facile en voiture et Petit Taxi depuis le centre de Fès. Stationnement disponible à proximité immédiate (1er étage, App 2, N° 56,zouagha Haut, Fès).'
                    : lang === 'ar'
                    ? 'سهولة الوصول بالسيارة أو الطاكسي الصغير: الطابق الأول، شقة 2، رقم 56، زواغة العليا (zouagha Haut)، فاس.'
                    : 'Easy access by car or Petit Taxi: 1er étage, App 2, N° 56,zouagha Haut, Fès.'}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Zouagha+Haut+Fes+Morocco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0EA5E9] hover:text-[#14B8A6]"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'fr'
                      ? 'Itinéraire Google Maps'
                      : lang === 'ar'
                      ? 'الاتجاهات عبر خرائط جوجل'
                      : 'Get Directions on Google Maps'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Appointment Form */}
        <div className="lg:col-span-7 rounded-3xl border border-[#D8EEF8] bg-white p-6 sm:p-10 shadow-xs">
          <h2 className="text-2xl font-bold text-[#0F2942] mb-2">
            {content.bookLabel}
          </h2>
          <p className="text-sm text-[#3B5B76] mb-6">
            {lang === 'fr'
              ? 'Remplissez le formulaire ci-dessous et notre équipe vous recontactera très rapidement pour confirmer votre créneau.'
              : lang === 'ar'
              ? 'يرجى ملء الاستمارة أدناه وسنتواصل معك في أقرب وقت لتأكيد موعدك.'
              : 'Fill out the form and we will get back to you as soon as possible.'}
          </p>
          <AppointmentForm lang={lang} />
        </div>
      </div>

      {/* Bottom Emergency Strip */}
      <div className="rounded-3xl border border-[#D8EEF8] bg-[#F0F9FF] p-8 md:p-10 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 text-center md:text-start">
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-[#0EA5E9] text-white items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6 text-[#14B8A6]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0F2942] mb-1">
                {lang === 'fr'
                  ? 'Vous avez une urgence dentaire ?'
                  : lang === 'ar'
                  ? 'هل لديك حالة أسنان طارئة؟'
                  : 'Have a dental emergency?'}
              </h3>
              <p className="text-sm sm:text-base text-[#3B5B76]">
                {lang === 'fr'
                  ? 'Appelez-nous immédiatement pour une prise en charge le jour même.'
                  : lang === 'ar'
                  ? 'اتصل بنا فوراً للحصول على رعاية مستعجلة في نفس اليوم.'
                  : 'Call us immediately for same-day emergency care.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phoneClean[0]}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0EA5E9] text-white font-semibold rounded-xl shadow-md hover:bg-[#0284C7] transition-all"
            >
              <Phone className="w-4 h-4 text-[#14B8A6]" />
              <span className="font-mono-tabular">Call {CLINIC_INFO.phones[0]}</span>
            </a>
            <a
              href={`tel:${CLINIC_INFO.phoneClean[1]}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-[#D8EEF8] text-[#0EA5E9] font-mono-tabular font-semibold rounded-xl hover:border-[#0EA5E9] transition-all"
            >
              <span>{CLINIC_INFO.phones[1]}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
