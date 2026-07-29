import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { TeamSection } from './components/TeamSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SymptomCheckerModal } from './components/SymptomCheckerModal';
import { ReferralModal } from './components/ReferralModal';
import { FloatingActionBar } from './components/FloatingActionBar';
import { openBookingPortal } from './data/clinicData';

export const AppContent: React.FC = () => {
  const [isSymptomOpen, setIsSymptomOpen] = useState(false);
  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Opens the external Provet Cloud booking system in a new tab
  const handleOpenBooking = (_serviceId?: string) => {
    openBookingPortal();
  };

  const handleOpenBookingWithVet = (_vetId: string) => {
    openBookingPortal();
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'specialties', 'team', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased">
      <Header
        onOpenBooking={() => handleOpenBooking()}
        onOpenSymptomGuide={() => setIsSymptomOpen(true)}
        onOpenReferral={() => setIsReferralOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenSymptomGuide={() => setIsSymptomOpen(true)}
        />

        <ServicesSection
          onSelectServiceToBook={(serviceId) => handleOpenBooking(serviceId)}
        />

        <SpecialtiesSection
          onSelectServiceToBook={(serviceId) => handleOpenBooking(serviceId)}
          onOpenReferral={() => setIsReferralOpen(true)}
        />

        <WhyUsSection
          onOpenBooking={() => handleOpenBooking()}
        />

        <TeamSection
          onOpenBookingWithVet={(vetId) => handleOpenBookingWithVet(vetId)}
        />

        <ReviewsSection />

        <ContactSection
          onOpenBooking={() => handleOpenBooking()}
        />
      </main>

      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenSymptomGuide={() => setIsSymptomOpen(true)}
        onOpenReferral={() => setIsReferralOpen(true)}
      />

      <FloatingActionBar
        onOpenBooking={() => handleOpenBooking()}
        onOpenSymptomGuide={() => setIsSymptomOpen(true)}
      />

      {/* Symptom Triage Modal - still handled internally */}
      <SymptomCheckerModal
        isOpen={isSymptomOpen}
        onClose={() => setIsSymptomOpen(false)}
        onSelectServiceToBook={(serviceId) => handleOpenBooking(serviceId)}
      />

      {/* Referral submission for other clinics */}
      <ReferralModal
        isOpen={isReferralOpen}
        onClose={() => setIsReferralOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
