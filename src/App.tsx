import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import {
  CLINIC_INFO,
  LANGUAGES,
  type LanguageCode,
  type DentalServiceItem,
} from './lib/clinicData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { BookingModal } from './components/BookingModal';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

const DEFAULT_LANG: LanguageCode = 'fr';

function getStoredLang(): LanguageCode {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem('cabinet-lang');
    if (saved === 'fr' || saved === 'ar') {
      return saved;
    }
  }
  return DEFAULT_LANG;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppContent() {
  const [lang, setLang] = useState<LanguageCode>(getStoredLang);
  const [selectedServiceDetail, setSelectedServiceDetail] =
    useState<DentalServiceItem | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string>('care');
  const [bookingNote, setBookingNote] = useState<string>('');

  useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.dir = LANGUAGES[lang].dir;
    htmlEl.lang = LANGUAGES[lang].code;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('cabinet-lang', lang);
    }
  }, [lang]);

  const handleOpenBooking = (serviceId?: string, note?: string) => {
    if (serviceId) setBookingServiceId(serviceId);
    if (note !== undefined) setBookingNote(note);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FDFF] text-[#0F2942]">
      <ScrollToTop />
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenBooking={(serviceId) => handleOpenBooking(serviceId)}
      />

      <main className="flex-1 relative">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                lang={lang}
                onOpenBooking={handleOpenBooking}
                onSelectServiceDetail={(srv) => setSelectedServiceDetail(srv)}
              />
            }
          />
          <Route
            path="/about"
            element={<About lang={lang} onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/services"
            element={
              <Services
                lang={lang}
                onOpenBooking={handleOpenBooking}
                onSelectServiceDetail={(srv) => setSelectedServiceDetail(srv)}
              />
            }
          />
          <Route path="/contact" element={<Contact lang={lang} />} />
          <Route path="/privacy" element={<PrivacyPolicy lang={lang} />} />
        </Routes>
      </main>

      <Footer lang={lang} onOpenBooking={handleOpenBooking} />

      {/* Clinical Protocol Detail Modal */}
      <ServiceDetailModal
        service={selectedServiceDetail}
        lang={lang}
        onClose={() => setSelectedServiceDetail(null)}
        onBookService={(serviceId) => handleOpenBooking(serviceId)}
      />

      {/* Interactive Appointment Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        lang={lang}
        initialServiceId={bookingServiceId}
        initialNote={bookingNote}
      />

      {/* Floating WhatsApp Appointment Button */}
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsappIntl}?text=${encodeURIComponent(
          lang === 'ar'
            ? 'مرحباً د. سعيد محمد ياسين (Cabinet Family Dental فاس)، أود حجز موعد في العيادة.'
            : 'Bonjour Dr. Said Mohammed Yassine (Cabinet Family Dental Fès), je souhaite prendre rendez-vous.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-bold text-sm shadow-xl shadow-[#10B981]/30 transition-all hover:scale-105"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
        <span>{lang === 'ar' ? 'احجز موعدًا WhatsApp' : 'RDV WhatsApp'}</span>
      </a>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
