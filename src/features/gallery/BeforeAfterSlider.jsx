import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MoveHorizontal } from 'lucide-react';
import { cn } from '../../lib/cn';

/**
 * Interactive Before / After comparison slider.
 * Features an opening peek scrub on first scroll-into-view, pointer drag
 * (touch-action: pan-y), click-to-jump, and full keyboard Arrow support.
 */
export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  initialPosition = 50,
  className = '',
}) {
  const containerRef = useRef(null);
  const peekTweenRef = useRef(null);
  const userInteractedRef = useRef(false);
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);

  const cancelPeek = useCallback(() => {
    userInteractedRef.current = true;
    if (peekTweenRef.current) {
      peekTweenRef.current.kill();
      peekTweenRef.current = null;
    }
  }, []);

  // Subtle one-time opening peek on scroll-into-view to signal interactivity
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let triggered = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered && !userInteractedRef.current) {
          triggered = true;
          const state = { pos: 26 };
          setPosition(26);
          peekTweenRef.current = gsap.to(state, {
            pos: initialPosition,
            duration: 0.9,
            delay: 0.15,
            ease: 'power3.out',
            onUpdate: () => {
              if (!userInteractedRef.current) {
                setPosition(Math.round(state.pos * 10) / 10);
              }
            },
          });
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (peekTweenRef.current) peekTweenRef.current.kill();
    };
  }, [initialPosition]);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(98, Math.max(2, raw));
    setPosition(Math.round(clamped * 10) / 10);
  }, []);

  const handlePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    cancelPeek();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleKeyDown = (event) => {
    const step = event.shiftKey ? 10 : 3;
    if (
      event.key === 'ArrowLeft' ||
      event.key === 'ArrowRight' ||
      event.key === 'Home' ||
      event.key === 'End'
    ) {
      cancelPeek();
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => Math.max(2, prev - step));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => Math.min(98, prev + step));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(2);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(98);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: 'pan-y' }}
      className={cn(
        'relative w-full aspect-[4/3] sm:aspect-[16/9] xl:aspect-[21/9] xl:max-h-[760px] overflow-hidden select-none bg-[var(--ink)] border border-[var(--line)] rounded-[var(--radius-card)] cursor-ew-resize group',
        className,
      )}
    >
      {/* Base Layer: AFTER (Full width underneath) */}
      <img
        src={afterImage}
        alt={afterAlt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />

      {/* Clipped Top Layer: BEFORE */}
      <div
        aria-hidden="true"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Subtle top & bottom framing vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/55"
      />

      {/* Corner State Labels */}
      <span className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 z-10 rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[rgba(11,11,13,0.85)] px-2.5 py-1 font-display text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-[var(--chrome)] uppercase">
        {beforeLabel}
      </span>

      <span className="pointer-events-none absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-[var(--radius-sharp)] border border-[rgba(245,197,24,0.45)] bg-[rgba(11,11,13,0.88)] px-2.5 py-1 font-display text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-[var(--aura)] uppercase">
        {afterLabel}
      </span>

      {/* Precision Vertical Divider & Draggable Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after finish"
        aria-valuemin={2}
        aria-valuemax={98}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center focus-visible:outline-none"
      >
        <span
          aria-hidden="true"
          className="h-full w-[2px] bg-[var(--aura)] shadow-[0_0_12px_rgba(245,197,24,0.45)]"
        />

        <div
          className={cn(
            'absolute top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-[var(--aura)] bg-[var(--ink)] text-[var(--aura)] shadow-[0_4px_20px_rgba(0,0,0,0.75)] transition-transform duration-150',
            isDragging
              ? 'scale-110 bg-[var(--aura)] text-[var(--ink)]'
              : 'group-hover:scale-105',
          )}
        >
          <MoveHorizontal className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Interactive Hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-30 rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[rgba(11,11,13,0.92)] px-3 py-1 font-display text-[10px] tracking-[0.16em] text-[var(--steel)] uppercase whitespace-nowrap">
        Drag Slider To Compare
      </div>
    </div>
  );
}

export default BeforeAfterSlider;
