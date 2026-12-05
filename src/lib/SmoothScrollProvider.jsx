import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'home',
  'services',
  'packages',
  'gallery',
  'about',
  'reviews',
  'contact',
];

const SmoothScrollContext = createContext({
  activeSection: 'home',
  scrollToTarget: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Coordinates Lenis weighted desktop inertia scrolling with GSAP ScrollTrigger,
 * active section tracking, global anchor links, and intro/drawer scroll locks.
 */
export function SmoothScrollProvider({ children, isLocked = false }) {
  const lenisRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToTarget = useCallback((selectorOrId) => {
    const cleanId = selectorOrId.replace(/^#/, '');
    const el = document.getElementById(cleanId);
    if (!el) return;

    const headerOffset = window.innerWidth >= 1024 ? -84 : -76;

    if (lenisRef.current) {
      window.requestAnimationFrame(() => {
        if (!lenisRef.current) return;
        lenisRef.current.start();
        lenisRef.current.scrollTo(el, {
          offset: headerOffset,
          duration: 1.1,
        });
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let lenis = null;
    let rafCallback = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
      });

      lenisRef.current = lenis;

      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });

      rafCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    // Active section tracking via ScrollTrigger
    const triggers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    }).filter(Boolean);

    // Intercept internal #anchor clicks for weighted Lenis gliding
    const onDocumentClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.getElementById(href.slice(1));
      if (!targetEl) return;

      event.preventDefault();
      scrollToTarget(href);
      window.history.replaceState(null, '', href);
    };
    document.addEventListener('click', onDocumentClick);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', onDocumentClick);
      triggers.forEach((tr) => tr.kill());
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [scrollToTarget]);

  // Synchronize Lenis lock state with Intro overlay or Mobile Drawer
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
      ScrollTrigger.refresh();
    }
  }, [isLocked]);

  const value = useMemo(
    () => ({
      activeSection,
      scrollToTarget,
    }),
    [activeSection, scrollToTarget],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export default SmoothScrollProvider;
