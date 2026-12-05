import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { useSmoothScroll } from '../lib/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];
const EASE_SETTLE = [0.65, 0, 0.35, 1];

/**
 * Section 1 — Home / Hero
 * Post-reveal choreography:
 * 1) Dual intro settle: car glides cleanly from spotlight into right showcase in sync with logo flight
 * 2) Subtle studio light sweep across the S-Class bodywork
 * 3) Damped cursor-depth parallax on desktop fine pointers
 * 4) Minimal bottom scroll cue that fades away on scroll
 */
export function Home({ bgReady = true, isReady = true }) {
  const heroRef = useRef(null);
  const carParallaxRef = useRef(null);
  const foregroundRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const [hasScrolled, setHasScrolled] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [isDesktopLayout, setIsDesktopLayout] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 640px)').matches
      : true,
  );

  // Raw cursor offset normalized [-1..1]
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 90, damping: 24, mass: 0.6 };
  const carMouseX = useSpring(rawX, springConfig);
  const carMouseY = useSpring(rawY, springConfig);

  const fgRawX = useMotionValue(0);
  const fgRawY = useMotionValue(0);
  const fgMouseX = useSpring(fgRawX, springConfig);
  const fgMouseY = useSpring(fgRawY, springConfig);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const layoutQuery = window.matchMedia('(min-width: 640px)');
    setFinePointer(pointerQuery.matches);
    setIsDesktopLayout(layoutQuery.matches);

    const onPointerChange = (e) => setFinePointer(e.matches);
    const onLayoutChange = (e) => setIsDesktopLayout(e.matches);
    pointerQuery.addEventListener?.('change', onPointerChange);
    layoutQuery.addEventListener?.('change', onLayoutChange);

    const onScroll = () => {
      setHasScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      pointerQuery.removeEventListener?.('change', onPointerChange);
      layoutQuery.removeEventListener?.('change', onLayoutChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(carParallaxRef.current, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(foregroundRef.current, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (event) => {
    if (shouldReduceMotion || !finePointer || !isReady || !heroRef.current) {
      return;
    }
    const rect = heroRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2; // [-1..1]
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    rawX.set(nx * -10);
    rawY.set(ny * -7);
    fgRawX.set(nx * 4);
    fgRawY.set(ny * 3);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    fgRawX.set(0);
    fgRawY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="AURA AUTO CARE Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full flex flex-col justify-start sm:flex-row sm:items-center overflow-hidden bg-[var(--ink)] pt-[76px] lg:pt-[84px] pb-16 sm:pb-16"
    >
      {/* Layer 1: GSAP Scroll Parallax Car Wrapper */}
      <motion.div
        ref={carParallaxRef}
        initial={{ opacity: 0 }}
        animate={bgReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
        className="relative w-full aspect-[16/9] shrink-0 overflow-hidden sm:aspect-auto sm:absolute sm:inset-0 sm:h-full z-0 pointer-events-none select-none will-change-transform"
      >
        {/* Layer 2: Damped Cursor Depth Wrapper (Desktop only) */}
        <motion.div
          style={
            finePointer && !shouldReduceMotion
              ? { x: carMouseX, y: carMouseY }
              : undefined
          }
          className="h-full w-full will-change-transform"
        >
          {/* Layer 2.5: Intro-to-Hero Car Settle (glides right in sync with top-left logo flight) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { x: isDesktopLayout ? '-7%' : 0, scale: 1.07 }
            }
            animate={
              shouldReduceMotion || bgReady
                ? { x: '0%', scale: 1 }
                : { x: isDesktopLayout ? '-7%' : 0, scale: 1.07 }
            }
            transition={{
              duration: 1.35,
              ease: EASE_SETTLE,
            }}
            className="h-full w-full will-change-transform"
          >
            {/* Layer 3: Subtle Ambient Studio Zoom (starts gently once settled) */}
            <motion.div
              initial={{ scale: 1 }}
              animate={
                isReady && !shouldReduceMotion
                  ? { scale: [1.0, 1.045] }
                  : { scale: 1 }
              }
              transition={{
                duration: 18,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="h-full w-full will-change-transform sm:translate-x-[4%] lg:translate-x-[5%]"
            >
              <img
                src="/images/hero-car-placeholder.jpg"
                alt="Obsidian-black Mercedes-Benz S-Class luxury sedan in dark detailing studio"
                className="h-full w-full object-cover object-[76%_50%] sm:object-[82%_center] lg:object-right brightness-[1.24] contrast-[1.06]"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Subtle Studio Light Sweep Across Bodywork (echoes intro light bar) */}
        {isReady && !shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-120%' }}
            animate={{ x: '220%' }}
            transition={{
              duration: 2.6,
              delay: 1.2,
              repeat: Infinity,
              repeatDelay: 6.0,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
          />
        )}

        {/* Subtle ambient studio highlight behind the vehicle */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 74% 52%, rgba(233, 236, 240, 0.09) 0%, transparent 56%)',
          }}
        />

        {/* Desktop horizontal scrim: clean dark left channel so text/CTAs never touch the car */}
        <div
          className="hidden sm:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,11,13,1) 0%, rgba(11,11,13,0.92) 32%, rgba(11,11,13,0.35) 45%, rgba(11,11,13,0) 60%)',
          }}
        />

        {/* Seamless vertical feather into #0B0B0D */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,11,13,0.5) 0%, rgba(11,11,13,0) 24%, rgba(11,11,13,0.22) 66%, rgba(11,11,13,1) 100%)',
          }}
        />
      </motion.div>

      {/* Hero Foreground Content */}
      <div
        ref={foregroundRef}
        className="relative z-10 aura-container py-4 sm:py-12 will-change-transform"
      >
        <motion.div
          style={
            finePointer && !shouldReduceMotion
              ? { x: fgMouseX, y: fgMouseY }
              : undefined
          }
          className="max-w-md sm:max-w-[440px] lg:max-w-[520px] xl:max-w-[580px]"
        >
          {/* Brand Tagline Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_CINEMATIC }}
            className="mb-3.5 sm:mb-5 inline-flex items-center gap-3 border-l-2 border-[var(--aura)] pl-3"
          >
            <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.26em] text-[var(--steel)] uppercase">
              {SITE_CONFIG.tagline}
            </span>
          </motion.div>

          {/* Split-Line Hero Headline */}
          <h1 className="font-display font-bold uppercase tracking-[0.04em] leading-[0.98] text-[clamp(2.25rem,4.3vw,4.15rem)]">
            <motion.span
              initial={{ opacity: 0, x: -32 }}
              animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_CINEMATIC }}
              className="block text-chrome-metallic"
            >
              YOUR CAR.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 32 }}
              animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_CINEMATIC }}
              className="block text-[var(--aura)] mt-1"
            >
              OUR PASSION.
            </motion.span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.32, ease: EASE_CINEMATIC }}
            className="mt-3.5 sm:mt-5 max-w-md text-base sm:text-lg text-[var(--steel)] font-normal leading-relaxed"
          >
            A fresh shine. A flawless finish. Every single time.
          </motion.p>

          {/* Primary Conversion Actions with staggered entrance + sheen & arrow nudge */}
          <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45, delay: 0.4, ease: EASE_CINEMATIC }}
            >
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                className="group relative overflow-hidden w-full sm:w-auto"
              >
                {/* One-time post-reveal metallic sheen + hover sheen */}
                {isReady && !shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-130%' }}
                    animate={{ x: '230%' }}
                    transition={{
                      duration: 0.9,
                      delay: 1.35,
                      ease: EASE_CINEMATIC,
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                )}
                <span className="relative z-10">Book Your Wash</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45, delay: 0.48, ease: EASE_CINEMATIC }}
            >
              <Button
                href={buildWhatsAppUrl()}
                variant="secondary"
                size="lg"
                external
                className="group w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366] transition-transform duration-200 group-hover:scale-110" />
                WhatsApp Us
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Minimal Post-Reveal Bottom Scroll Cue (auto-hides on scroll) */}
      <motion.button
        type="button"
        onClick={() => scrollToTarget('#services')}
        aria-label="Scroll to Services"
        initial={{ opacity: 0, y: 8 }}
        animate={
          isReady && !hasScrolled
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 8 }
        }
        transition={{
          duration: 0.45,
          delay: isReady && !hasScrolled ? 0.9 : 0,
          ease: EASE_CINEMATIC,
        }}
        className={`hidden sm:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--aura)] ${
          hasScrolled || !isReady ? 'pointer-events-none' : ''
        }`}
      >
        <span className="font-display text-[10px] font-semibold tracking-[0.26em] text-[var(--steel)]/75 uppercase">
          Scroll
        </span>
        <span
          aria-hidden="true"
          className="relative h-7 w-px bg-[var(--line)] overflow-hidden"
        >
          {!shouldReduceMotion && (
            <motion.span
              animate={{ y: ['-100%', '220%'] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-x-0 top-0 h-3 bg-[var(--aura)]"
            />
          )}
        </span>
      </motion.button>

      {/* Bottom Precision Divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="aura-divider" />
      </div>
    </section>
  );
}

export default Home;
