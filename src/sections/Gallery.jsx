import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GALLERY_COMPARISON, GALLERY_SHOWCASE } from '../data/siteContent';
import { BeforeAfterSlider } from '../features/gallery/BeforeAfterSlider';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 4 — Gallery
 * Full-width interactive Before/After comparison stage paired with an
 * asymmetric 12-column editorial detail strip with subtle GSAP scroll depth.
 */
export function Gallery() {
  const sectionRef = useRef(null);
  const stripRef = useRef(null);
  const [featured, ...secondary] = GALLERY_SHOWCASE;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-reveal-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.gallery-strip-left',
        { y: 14 },
        {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        '.gallery-strip-right',
        { y: -10 },
        {
          y: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-[var(--ink)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)] overflow-hidden"
    >
      <div className="aura-container">
        {/* Section Header */}
        <div className="gallery-reveal-anim max-w-xl mb-10 sm:mb-12">
          <h2
            id="gallery-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-chrome-metallic"
          >
            Gallery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--steel)] leading-relaxed">
            Drag the handle across the studio panel to compare pre-wash road grime
            against a freshly detailed clear-coat finish.
          </p>
        </div>

        {/* Stage 1: Interactive Before / After Comparison Slider */}
        <div className="gallery-reveal-anim">
          <BeforeAfterSlider
            beforeImage={GALLERY_COMPARISON.beforeImage}
            beforeAlt={GALLERY_COMPARISON.beforeAlt}
            afterImage={GALLERY_COMPARISON.afterImage}
            afterAlt={GALLERY_COMPARISON.afterAlt}
            initialPosition={48}
          />

          <div className="mt-3 flex items-center justify-between text-xs text-[var(--steel)]">
            <span className="font-display uppercase tracking-[0.12em] text-[var(--chrome)]/90">
              {GALLERY_COMPARISON.title}
            </span>
          </div>
        </div>

        {/* Stage 2: Asymmetric Editorial Showcase Strip */}
        <div
          ref={stripRef}
          className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5"
        >
          {featured && (
            <figure className="gallery-strip-left lg:col-span-7 group relative overflow-hidden border border-[var(--line)] bg-[var(--panel)] rounded-[var(--radius-card)]">
              <div className="aspect-[16/10] sm:aspect-[16/9] lg:h-full lg:min-h-[340px] w-full overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.alt}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-[0.9] contrast-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(11,11,13,0.9)] via-[rgba(11,11,13,0.2)] to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span className="font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[var(--aura)] uppercase">
                  {featured.subtitle}
                </span>
                <p className="mt-1 font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.04em] text-[var(--chrome)]">
                  {featured.title}
                </p>
              </figcaption>
            </figure>
          )}

          <div className="gallery-strip-right lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
            {secondary.map((item) => (
              <figure
                key={item.id}
                className="group relative overflow-hidden border border-[var(--line)] bg-[var(--panel)] rounded-[var(--radius-card)]"
              >
                <div className="aspect-[16/10] lg:aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover brightness-[0.88] contrast-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(11,11,13,0.92)] via-[rgba(11,11,13,0.2)] to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-[var(--aura)] uppercase">
                    {item.subtitle}
                  </span>
                  <p className="mt-1 font-display text-base font-semibold uppercase tracking-[0.04em] text-[var(--chrome)]">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
