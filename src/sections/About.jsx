import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Leaf, ThumbsUp, UserCheck } from 'lucide-react';
import { ABOUT_TRUST_POINTS } from '../data/siteContent';
import { SITE_CONFIG } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Leaf,
  UserCheck,
  Clock,
  ThumbsUp,
};

/**
 * Section 5 — About Us
 * Editorial split layout with sequential GSAP ScrollTrigger trust-ledger reveals.
 */
export function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-story-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.utils.toArray('.about-trust-row').forEach((row, idx) => {
        gsap.from(row, {
          x: 20,
          opacity: 0,
          duration: 0.5,
          delay: idx * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[var(--ink)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)]"
    >
      <div className="aura-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
          {/* Left Column: Editorial Brand Story */}
          <div className="about-story-anim lg:col-span-5 lg:sticky lg:top-[108px]">
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-chrome-metallic"
            >
              About AURA Auto Care
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[var(--chrome)]/90 leading-relaxed">
              Every vehicle deserves disciplined attention—from safe snow-foam pre-washes
              to spotless glass and conditioned cabin surfaces.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[var(--steel)] leading-relaxed">
              At AURA AUTO CARE, we focus on clean processes, dependable turnaround, and
              visible results you can inspect panel by panel. No shortcuts, no rushed
              wipe-downs—just consistent automotive care built around your car.
            </p>

            <div className="mt-8 pt-6 border-t border-[var(--line)] flex items-center justify-between gap-4">
              <span className="font-display text-xs font-semibold tracking-[0.22em] text-[var(--aura)] uppercase">
                {SITE_CONFIG.tagline}
              </span>
              <span className="h-[2px] w-12 bg-[var(--aura)]" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Hairline Trust Ledger */}
          <div className="lg:col-span-7 border-t border-b border-[var(--line)] divide-y divide-[var(--line)]">
            {ABOUT_TRUST_POINTS.map((point) => {
              const IconComponent = ICON_MAP[point.icon] || Leaf;

              return (
                <div
                  key={point.id}
                  className="about-trust-row group flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 py-6 sm:py-7 px-2 sm:px-4 transition-colors duration-200 hover:bg-[var(--panel)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel-2)] text-[var(--aura)] group-hover:bg-[var(--aura)] group-hover:text-[var(--ink)] group-hover:border-[var(--aura)] transition-colors duration-200">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.04em] text-[var(--chrome)] group-hover:text-[var(--aura)] transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[var(--steel)] leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
