import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { PACKAGE_COMPARISON_ROWS, PACKAGES_LIST } from '../data/siteContent';
import { useSmoothScroll } from '../lib/SmoothScrollProvider';
import { Button } from '../components/Button';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/cn';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 3 — Packages & Pricing
 * Asymmetric split layout with GSAP ScrollTrigger tabular price roll-up,
 * live inclusion comparison highlighting, and Lenis Book Now gliding.
 */
export function Packages({ onSelectPackage }) {
  const sectionRef = useRef(null);
  const [highlightedTier, setHighlightedTier] = useState('premium');
  const { scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.package-tier-anim', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Tabular price count-up triggered together when Packages enters view
      gsap.utils.toArray('.package-price-num').forEach((el) => {
        const targetVal = Number(el.getAttribute('data-target') || 0);
        const startVal = Math.round(targetVal * 0.65);
        const counter = { val: startVal };
        gsap.to(counter, {
          val: targetVal,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookClick = (pkg) => {
    if (onSelectPackage) {
      onSelectPackage(`${pkg.name} Package (${pkg.currency}${pkg.price})`);
    }
    scrollToTarget('#contact');
  };

  return (
    <section
      ref={sectionRef}
      id="packages"
      aria-label="Packages and Pricing"
      className="relative bg-[var(--ink)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)]"
    >
      <div className="aura-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Editorial Intro + Live Feature Comparison Matrix */}
          <div className="lg:col-span-5 lg:sticky lg:top-[108px] order-2 lg:order-1">
            <div className="hidden lg:block mb-8">
              <h2 className="font-display text-[2.5rem] xl:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-chrome-metallic">
                Packages &amp; Pricing
              </h2>
              <p className="mt-3 text-base text-[var(--steel)] leading-relaxed">
                Three structured wash and detailing packages built around how deep you want
                to reset your car.
              </p>
            </div>

            {/* Inclusion Comparison Matrix */}
            <div className="border border-[var(--line)] bg-[var(--panel)] rounded-[var(--radius-card)] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--line)] bg-[var(--panel-2)]">
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-[var(--chrome)] uppercase">
                  Package Comparison
                </span>
                <span className="font-display text-[10px] tracking-[0.14em] text-[var(--steel)] uppercase">
                  Demo Rates
                </span>
              </div>

              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--line)] text-[10px] sm:text-[11px] font-display tracking-[0.12em] uppercase text-[var(--steel)]">
                    <th scope="col" className="py-2.5 pl-3.5 pr-2 font-semibold">
                      Treatment
                    </th>
                    {PACKAGES_LIST.map((pkg) => (
                      <th
                        key={pkg.id}
                        scope="col"
                        className={cn(
                          'py-2.5 px-2 text-center font-semibold transition-colors',
                          highlightedTier === pkg.id
                            ? 'text-[var(--aura)] bg-[rgba(245,197,24,0.06)]'
                            : 'text-[var(--steel)]',
                        )}
                      >
                        <span className="hidden sm:inline">{pkg.name}</span>
                        <span className="sm:hidden">
                          {pkg.id === 'basic'
                            ? 'Basic'
                            : pkg.id === 'premium'
                              ? 'Prem.'
                              : 'Comp.'}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[var(--line)]">
                  {PACKAGE_COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.label}
                      className="text-xs sm:text-[13px] hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-2.5 pl-3.5 pr-2 text-[var(--chrome)]/90 font-medium">
                        {row.label}
                      </td>
                      {['basic', 'premium', 'complete'].map((tierKey) => {
                        const included = row[tierKey];
                        const isHighlighted = highlightedTier === tierKey;
                        return (
                          <td
                            key={tierKey}
                            className={cn(
                              'py-2.5 px-2 text-center transition-colors',
                              isHighlighted && 'bg-[rgba(245,197,24,0.06)]',
                            )}
                          >
                            {included ? (
                              <Check
                                aria-label="Included"
                                className={cn(
                                  'mx-auto h-4 w-4',
                                  tierKey === 'premium' || isHighlighted
                                    ? 'text-[var(--aura)]'
                                    : 'text-[var(--chrome)]',
                                )}
                              />
                            ) : (
                              <Minus
                                aria-label="Not included"
                                className="mx-auto h-3.5 w-3.5 text-[var(--steel)]/35"
                              />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--ink)]/60 text-[11px] text-[var(--steel)]/80">
                Prices shown are demonstration values and can be updated anytime.
              </div>
            </div>
          </div>

          {/* Right Column: Mobile Heading + 3 Stepped Horizontal Tier Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <div className="lg:hidden mb-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-chrome-metallic">
                Packages &amp; Pricing
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--steel)] leading-relaxed">
                Three structured wash and detailing packages built around how deep you want
                to reset your car.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {PACKAGES_LIST.map((pkg) => {
                const isPopular = pkg.popular;
                const isActive = highlightedTier === pkg.id;

                return (
                  <article
                    key={pkg.id}
                    onMouseEnter={() => setHighlightedTier(pkg.id)}
                    onFocus={() => setHighlightedTier(pkg.id)}
                    className={cn(
                      'package-tier-anim relative rounded-[var(--radius-card)] border transition-all duration-200 p-5 sm:p-6 lg:p-7',
                      isPopular
                        ? 'bg-[var(--panel-2)] border-[rgba(245,197,24,0.5)] border-l-[3px] border-l-[var(--aura)] shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
                        : cn(
                            'bg-[var(--panel)] border-[var(--line)] hover:border-[rgba(233,236,240,0.28)]',
                            isActive && 'border-[rgba(245,197,24,0.4)]',
                          ),
                    )}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        {isPopular && (
                          <div className="mb-1">
                            <Badge variant="accent">MOST POPULAR</Badge>
                          </div>
                        )}

                        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold uppercase tracking-[0.04em] text-[var(--chrome)]">
                          {pkg.name}
                        </h3>

                        <p className="text-sm text-[var(--steel)]">
                          {pkg.tagline}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start shrink-0 border-t sm:border-t-0 border-[var(--line)] pt-3 sm:pt-0">
                        <span className="font-display text-xs tracking-[0.14em] text-[var(--steel)] uppercase sm:mb-0.5">
                          Starting at
                        </span>
                        <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[var(--aura)]">
                          <span className="text-xl sm:text-2xl font-semibold mr-0.5 text-[var(--chrome)]">
                            {pkg.currency}
                          </span>
                          <span
                            className="package-price-num"
                            data-target={pkg.price}
                          >
                            {pkg.price}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <p className="font-display text-xs font-semibold tracking-[0.1em] uppercase text-[var(--chrome)]/90">
                          {pkg.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {pkg.includes.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1 rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--ink)]/70 px-2 py-0.5 text-[11px] text-[var(--steel)]"
                            >
                              <Check className="h-3 w-3 text-[var(--aura)] shrink-0" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Button
                        type="button"
                        variant={isPopular ? 'primary' : 'secondary'}
                        size="md"
                        onClick={() => handleBookClick(pkg)}
                        className="w-full md:w-auto shrink-0"
                      >
                        Book Now
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Packages;
