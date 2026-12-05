import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FastForward } from 'lucide-react';
import './Intro.css';

const DESKTOP_VIDEO_SRC = '/videos/aura-intro-desktop.mp4';
const MOBILE_VIDEO_SRC = '/videos/aura-intro-mobile.mp4';

// Exact normalized logo geometry measured from the 1920x1080 & 1080x1920 MP4s at t=4.2s
const VIDEO_LOGO_SPECS = {
  desktop: {
    aspect: 16 / 9,
    centerX: 0.4997,
    centerY: 0.1384,
    // 1.04 compensates for SVG viewBox horizontal padding (-40..2050 vs visible glyph width)
    widthRatio: 0.3307 * 1.04,
  },
  mobile: {
    aspect: 9 / 16,
    centerX: 0.4991,
    centerY: 0.393,
    widthRatio: 0.7907 * 1.04,
  },
};

const LOCK_TIME_SEC = 4.55;
const FLIGHT_TIME_SEC = 4.95;
const FLIGHT_DURATION_MS = 1450;
const SAFETY_TIMEOUT_MS = 10500;
const EASE_CINEMATIC = [0.22, 1, 0.36, 1];
const EASE_LOGO_FLIGHT = [0.65, 0, 0.35, 1];

function getViewportProfile() {
  if (typeof window === 'undefined') {
    return { isMobile: false, src: DESKTOP_VIDEO_SRC };
  }
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  return {
    isMobile,
    src: isMobile ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC,
  };
}

/**
 * Computes exact rendered center & width of the baked-in video logo
 * under object-fit: contain for any screen aspect ratio.
 */
function computeVideoLogoRect(isMobile) {
  const spec = isMobile ? VIDEO_LOGO_SPECS.mobile : VIDEO_LOGO_SPECS.desktop;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const screenAspect = vw / vh;

  let renderW;
  let renderH;
  let offsetX;
  let offsetY;

  if (screenAspect > spec.aspect) {
    renderH = vh;
    renderW = vh * spec.aspect;
    offsetX = (vw - renderW) / 2;
    offsetY = 0;
  } else {
    renderW = vw;
    renderH = vw / spec.aspect;
    offsetX = 0;
    offsetY = (vh - renderH) / 2;
  }

  const width = renderW * spec.widthRatio;
  // aura-logo.svg viewBox is 2090 x 692
  const height = width * (692 / 2090);

  return {
    centerX: offsetX + renderW * spec.centerX,
    centerY: offsetY + renderH * spec.centerY,
    width,
    height,
  };
}

/**
 * Cinematic Intro Video System (Phase 3 + Pixel-Aligned Logo Flight)
 * - Uses object-fit: contain for zero upscaling blur
 * - At t=4.6s locks the vector SVG logo cleanly over the video's logo
 * - At t=5.05s shrinks & flies the center logo to the top-left navbar slot
 *   while fading into the Homepage Hero S-Class composition behind it
 */
export function Intro({
  targetLogoRef,
  onHeroBgReveal,
  onRevealStart,
  onComplete,
}) {
  const videoRef = useRef(null);
  const stageRef = useRef('playing'); // 'playing' | 'locked' | 'flying' | 'skipping' | 'done'
  const timersRef = useRef([]);

  const [profile] = useState(getViewportProfile);
  const [stage, setStage] = useState('playing');
  const [mobileOverlayClear, setMobileOverlayClear] = useState(false);
  const [logoBox, setLogoBox] = useState(null);
  const [flightDelta, setFlightDelta] = useState({ dx: 0, dy: 0, scale: 1 });

  const scheduleTimer = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Lock page scrolling while intro overlay is mounted
  useEffect(() => {
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, []);

  const triggerSkipFade = useCallback(() => {
    if (
      stageRef.current === 'flying' ||
      stageRef.current === 'skipping' ||
      stageRef.current === 'done'
    ) {
      return;
    }
    stageRef.current = 'skipping';
    setStage('skipping');
    onHeroBgReveal?.();

    scheduleTimer(() => {
      onRevealStart?.();
    }, 380);

    scheduleTimer(() => {
      stageRef.current = 'done';
      onComplete?.();
    }, 640);
  }, [onHeroBgReveal, onRevealStart, onComplete, scheduleTimer]);

  const startLogoFlight = useCallback(() => {
    if (
      stageRef.current === 'flying' ||
      stageRef.current === 'skipping' ||
      stageRef.current === 'done'
    ) {
      return;
    }

    const startBox = logoBox || computeVideoLogoRect(profile.isMobile);
    const destEl = targetLogoRef?.current;

    if (!destEl) {
      triggerSkipFade();
      return;
    }

    const destRect = destEl.getBoundingClientRect();
    if (!destRect || destRect.width <= 0) {
      triggerSkipFade();
      return;
    }

    const destCenterX = destRect.left + destRect.width / 2;
    const destCenterY = destRect.top + destRect.height / 2;
    const scale = destRect.width / startBox.width;

    setLogoBox(startBox);
    setFlightDelta({
      dx: destCenterX - startBox.centerX,
      dy: destCenterY - startBox.centerY,
      scale,
    });

    stageRef.current = 'flying';
    setStage('flying');

    if (profile.isMobile) {
      // Mobile sequence: Logo flies to top-left first over dark backdrop, then car reveals smoothly
      const mobileFlightMs = 1150;
      scheduleTimer(() => {
        setMobileOverlayClear(true);
        onHeroBgReveal?.();
      }, mobileFlightMs - 100);

      scheduleTimer(() => {
        onRevealStart?.();
      }, mobileFlightMs + 320);

      scheduleTimer(() => {
        stageRef.current = 'done';
        onComplete?.();
      }, mobileFlightMs + 600);
    } else {
      // Desktop sequence: Logo-left and car-right settle together
      onHeroBgReveal?.();

      scheduleTimer(() => {
        onRevealStart?.();
      }, Math.round(FLIGHT_DURATION_MS * 0.82));

      scheduleTimer(() => {
        stageRef.current = 'done';
        onComplete?.();
      }, FLIGHT_DURATION_MS + 80);
    }
  }, [
    logoBox,
    profile.isMobile,
    targetLogoRef,
    onHeroBgReveal,
    onRevealStart,
    onComplete,
    scheduleTimer,
    triggerSkipFade,
  ]);

  // Keyboard Escape shortcut to skip intro
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        triggerSkipFade();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerSkipFade]);

  // 60fps time tracking via requestAnimationFrame for precise logo handoff
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return undefined;

    let rafId = 0;

    const safetyTimer = window.setTimeout(() => {
      if (stageRef.current === 'playing' || stageRef.current === 'locked') {
        triggerSkipFade();
      }
    }, SAFETY_TIMEOUT_MS);

    const tick = () => {
      const current = videoEl.currentTime;

      if (stageRef.current === 'playing' && current >= LOCK_TIME_SEC) {
        const computed = computeVideoLogoRect(profile.isMobile);
        setLogoBox(computed);
        stageRef.current = 'locked';
        setStage('locked');
      }

      if (stageRef.current === 'locked' && current >= FLIGHT_TIME_SEC) {
        startLogoFlight();
        return;
      }

      if (stageRef.current === 'playing' || stageRef.current === 'locked') {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        triggerSkipFade();
      });
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [profile.isMobile, startLogoFlight, triggerSkipFade]);

  const isOverlayFading = stage === 'flying' || stage === 'skipping';
  const shouldFadeBackdrop =
    stage === 'skipping' ||
    (stage === 'flying' && (!profile.isMobile || mobileOverlayClear));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AURA AUTO CARE Cinematic Intro"
      className="fixed inset-0 z-60 pointer-events-auto overflow-hidden"
    >
      {/* Dark backdrop + video layer */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: shouldFadeBackdrop ? 0 : 1 }}
        transition={{
          duration:
            stage === 'flying' ? (profile.isMobile ? 0.55 : 0.68) : 0.45,
          ease: EASE_CINEMATIC,
        }}
        className="aura-intro-overlay"
      >
        <motion.video
          ref={videoRef}
          src={profile.src}
          muted
          autoPlay
          playsInline
          preload="auto"
          animate={{ opacity: isOverlayFading ? 0 : 1 }}
          transition={{
            duration: profile.isMobile ? 0.18 : 0.45,
            ease: 'easeOut',
          }}
          onEnded={() => {
            if (stageRef.current === 'playing' || stageRef.current === 'locked') {
              startLogoFlight();
            }
          }}
          onError={triggerSkipFade}
          className="aura-intro-video"
        />

        <div aria-hidden="true" className="aura-intro-vignette" />
      </motion.div>

      {/* Aligned HTML SVG Logo Overlay (stays crisp & flies to top-left Navbar) */}
      {(stage === 'locked' || stage === 'flying') && logoBox && (
        <motion.img
          src="/images/aura-logo.svg"
          alt="AURA AUTO CARE"
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            scale: 1,
          }}
          animate={
            stage === 'flying'
              ? {
                  opacity: 1,
                  x: flightDelta.dx,
                  y: flightDelta.dy,
                  scale: flightDelta.scale,
                }
              : {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                }
          }
          transition={
            stage === 'flying'
              ? {
                  duration: (profile.isMobile ? 1150 : FLIGHT_DURATION_MS) / 1000,
                  ease: EASE_LOGO_FLIGHT,
                }
              : { duration: 0.22, ease: 'easeOut' }
          }
          style={{
            position: 'fixed',
            left: `${logoBox.centerX - logoBox.width / 2}px`,
            top: `${logoBox.centerY - logoBox.height / 2}px`,
            width: `${logoBox.width}px`,
            height: `${logoBox.height}px`,
            transformOrigin: 'center center',
            pointerEvents: 'none',
            zIndex: 70,
          }}
        />
      )}

      {/* Skip Intro Control */}
      {!isOverlayFading && (
        <button
          type="button"
          onClick={triggerSkipFade}
          className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-70 inline-flex items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[rgba(11,11,13,0.82)] backdrop-blur-sm px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--chrome)] hover:border-[var(--aura)] hover:text-[var(--aura)] transition-colors duration-200 cursor-pointer"
        >
          Skip Intro
          <FastForward
            className="h-3.5 w-3.5 text-[var(--aura)]"
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

export default Intro;
