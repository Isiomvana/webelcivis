import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ServicesSection } from './components/ServicesSection';
import { SupportGuideSection } from './components/SupportGuideSection';
import { FounderSection } from './components/FounderSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { SpecialistPortalModal } from './components/SpecialistPortalModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FirebaseProvider } from './context/FirebaseContext';
import type { AreaOfInterest } from './data/elcivisData';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [prefilledTopic, setPrefilledTopic] =
    useState<AreaOfInterest>('General Assessment');
  const [prefilledMessage, setPrefilledMessage] = useState('');
  const [prefillVersion, setPrefillVersion] = useState(0);

  const scrollToContact = useCallback(
    (topic?: AreaOfInterest, message?: string) => {
      if (topic) {
        setPrefilledTopic(topic);
      }
      if (typeof message === 'string') {
        setPrefilledMessage(message);
      }
      setPrefillVersion((v) => v + 1);

      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const handleScheduleFromHero = useCallback(() => {
    scrollToContact(
      'General Assessment',
      'Hello, I would like to schedule an initial child development and learning assessment.'
    );
  }, [scrollToContact]);

  const handleSelectService = useCallback(
    (area: AreaOfInterest, serviceTitle: string) => {
      scrollToContact(
        area,
        `Hello, I would like to inquire about ${serviceTitle} for my child.`
      );
    },
    [scrollToContact]
  );

  const handleDiscussFromGuide = useCallback(
    (topic: AreaOfInterest, message: string) => {
      scrollToContact(topic, message);
    },
    [scrollToContact]
  );

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#183F43]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#183F43] focus:text-[#FBF8F3] focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

          <main id="main-content" className="flex-1">
            <HeroSection onScheduleClick={handleScheduleFromHero} />
            <PhilosophySection />
            <ServicesSection onSelectService={handleSelectService} />
            <SupportGuideSection onDiscussWithSpecialist={handleDiscussFromGuide} />
            <FounderSection />
            <ContactSection
              prefilledTopic={prefilledTopic}
              prefilledMessage={prefilledMessage}
              prefillVersion={prefillVersion}
            />
          </main>

          <Footer onOpenSpecialistPortal={() => setPortalModalOpen(true)} />

          <ConsultationModal
            isOpen={bookingModalOpen}
            onClose={() => setBookingModalOpen(false)}
            onProceedToForm={() => scrollToContact('General Assessment')}
          />

          <SpecialistPortalModal
            isOpen={portalModalOpen}
            onClose={() => setPortalModalOpen(false)}
          />
        </div>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
