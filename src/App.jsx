import React, { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SmoothScrollProvider } from './lib/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { BookingBar } from './components/BookingBar';
import { Intro } from './features/intro/Intro';
import { Home } from './sections/Home';
import { Services } from './sections/Services';
import { Packages } from './sections/Packages';
import { Gallery } from './sections/Gallery';
import { About } from './sections/About';
import { Reviews } from './sections/Reviews';
import { Contact } from './sections/Contact';

function prefersReducedMotionOnLoad() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function App() {
  const navLogoRef = useRef(null);
  const [selectedService, setSelectedService] = useState(
    'Premium Package (₹599)',
  );
  const [showIntro, setShowIntro] = useState(() => !prefersReducedMotionOnLoad());
  const [heroBgReady, setHeroBgReady] = useState(() =>
    prefersReducedMotionOnLoad(),
  );
  const [heroReady, setHeroReady] = useState(() => prefersReducedMotionOnLoad());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHeroBgReveal = useCallback(() => {
    setHeroBgReady(true);
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHeroBgReady(true);
    setHeroReady(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHeroBgReady(false);
    setHeroReady(false);
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider isLocked={showIntro || mobileMenuOpen}>
        <div className="min-h-screen flex flex-col bg-[var(--ink)] text-[var(--chrome)]">
          {showIntro && (
            <Intro
              targetLogoRef={navLogoRef}
              onHeroBgReveal={handleHeroBgReveal}
              onRevealStart={handleRevealStart}
              onComplete={handleIntroComplete}
            />
          )}

          <Navbar
            logoRef={navLogoRef}
            logoVisible={!showIntro}
            isReady={heroReady}
            onMenuOpenChange={setMobileMenuOpen}
          />

          <main className="flex-1">
            <Home bgReady={heroBgReady} isReady={heroReady} />
            <Services />
            <Packages
              selectedService={selectedService}
              onSelectPackage={setSelectedService}
            />
            <Gallery />
            <About />
            <Reviews />
            <Contact selectedService={selectedService} />
          </main>

          <Footer onReplayIntro={handleReplayIntro} />

          {!showIntro && (
            <>
              <WhatsAppButton />
              <BookingBar />
            </>
          )}
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
