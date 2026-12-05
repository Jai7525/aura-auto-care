import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/siteContent';
import { Tabs } from '../components/ui/Tabs';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 2 — Services
 * Full-bleed edge-to-edge hairline matrix with GSAP ScrollTrigger staggered entrance
 * and smooth re-stagger on discipline filter change.
 */
export function Services() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const hasEnteredRef = useRef(false);
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleServices = useMemo(() => {
    if (activeCategory === 'all') return SERVICES_LIST;
    return SERVICES_LIST.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  // Initial scroll-triggered reveal
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.services-header-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.service-cell-anim', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            hasEnteredRef.current = true;
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle re-stagger when filtering categories after initial scroll entry
  useEffect(() => {
    if (!hasEnteredRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-cell-anim',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[var(--ink)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)]"
    >
      <div className="aura-container">
        {/* Asymmetric Editorial Header Bar */}
        <div className="services-header-anim flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-chrome-metallic"
            >
              Our Services
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--steel)] leading-relaxed">
              Eight specialized treatments engineered to clean safely, restore deep gloss,
              and protect your vehicle inside and out.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <span className="font-display text-[11px] tracking-[0.18em] text-[var(--steel)]/70 uppercase">
              Filter By Discipline
            </span>
            <Tabs
              ariaLabel="Filter car care services"
              items={SERVICE_CATEGORIES}
              value={activeCategory}
              onChange={setActiveCategory}
            />
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Hairline Matrix: 2 cols mobile/tablet, 4 cols desktop */}
      <div
        ref={gridRef}
        className="w-full grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border-y border-[var(--line)]"
      >
        {visibleServices.map((service) => {
          const globalIndex =
            SERVICES_LIST.findIndex((item) => item.id === service.id) + 1;
          const numberLabel = String(globalIndex).padStart(2, '0');

          return (
            <article
              key={service.id}
              className="service-cell-anim group relative flex flex-col bg-[var(--panel)] transition-colors duration-200 hover:bg-[var(--panel-2)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-[var(--aura)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
              />

              {/* Visual Photo Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ink)] border-b border-[var(--line)]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-[0.9] contrast-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[rgba(11,11,13,0.72)] via-[rgba(11,11,13,0.12)] to-[rgba(11,11,13,0.45)]"
                />

                {/* Top Overlay Row: Spec Number */}
                <div className="absolute inset-x-2.5 top-2.5 sm:inset-x-3.5 sm:top-3.5 flex items-center justify-end">
                  <span className="rounded-[var(--radius-sharp)] bg-[rgba(11,11,13,0.8)] px-2 py-0.5 font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-[var(--chrome)] tabular-nums border border-[var(--line)]">
                    {numberLabel}
                  </span>
                </div>
              </div>

              {/* Spec Card Body */}
              <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-[var(--steel)]/75 uppercase">
                  {service.categoryLabel}
                </span>

                <h3 className="mt-1.5 font-display text-[13px] sm:text-base lg:text-[17px] font-semibold uppercase tracking-[0.04em] text-[var(--chrome)] group-hover:text-[var(--aura)] transition-colors leading-snug">
                  {service.name}
                </h3>

                <p className="mt-2 text-xs sm:text-[13px] text-[var(--steel)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
