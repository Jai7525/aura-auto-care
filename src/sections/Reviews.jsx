import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/siteContent';
import { cn } from '../lib/cn';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

function RatingStars({ rating }) {
  return (
    <div
      role="img"
      className="inline-flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`h-3.5 w-3.5 ${
            idx < rating
              ? 'fill-[var(--aura)] text-[var(--aura)]'
              : 'text-[var(--line)]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/**
 * Section 6 — Reviews
 * Option 3 (Hybrid): Interactive editorial spotlight on top paired with a
 * continuous slow horizontal ticker strip below (pauses on hover/focus; click any
 * ticker card to feature it in the spotlight).
 */
export function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const total = SAMPLE_REVIEWS.length;
  const activeReview = SAMPLE_REVIEWS[activeIndex] || SAMPLE_REVIEWS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative bg-[var(--ink)] py-16 sm:py-20 lg:py-24 border-b border-[var(--line)] overflow-hidden"
    >
      <div className="aura-container">
        {/* Section Header + Manual Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <h2
              id="reviews-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-chrome-metallic"
            >
              Customer Reviews
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--steel)] leading-relaxed">
              Driver impressions across foam washes, cabin detailing, and full exterior protection.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
            <span className="font-display text-xs font-semibold tracking-[0.18em] text-[var(--steel)] tabular-nums whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel)] text-[var(--chrome)] hover:border-[var(--aura)] hover:text-[var(--aura)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel)] text-[var(--chrome)] hover:border-[var(--aura)] hover:text-[var(--aura)] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Editorial Spotlight */}
        <div className="relative overflow-hidden border border-[var(--line)] border-l-[3px] border-l-[var(--aura)] bg-[var(--panel-2)] rounded-[var(--radius-card)] p-6 sm:p-8 lg:p-10 mb-8 min-h-[210px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeReview.id}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 24 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -24 }
              }
              transition={{ duration: 0.36, ease: EASE_CINEMATIC }}
              className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10"
            >
              <div className="space-y-4 max-w-4xl">
                <div className="flex items-center gap-3">
                  <Quote
                    className="h-5 w-5 text-[var(--aura)] shrink-0"
                    aria-hidden="true"
                  />
                  <RatingStars rating={activeReview.rating} />
                </div>

                <blockquote className="text-lg sm:text-xl lg:text-2xl font-normal text-[var(--chrome)] leading-relaxed">
                  “{activeReview.quote}”
                </blockquote>
              </div>

              <div className="lg:text-right shrink-0 border-t lg:border-t-0 lg:border-l border-[var(--line)] pt-4 lg:pt-0 lg:pl-8">
                <p className="font-display text-base sm:text-lg font-semibold uppercase tracking-[0.06em] text-[var(--chrome)]">
                  {activeReview.name}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[var(--steel)]">
                  {activeReview.vehicle}
                </p>
                <p className="mt-1 font-display text-[11px] tracking-[0.14em] text-[var(--aura)] uppercase">
                  {activeReview.packageUsed}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Slow Horizontal Ticker Strip */}
      <div
        className={cn(
          'aura-marquee-viewport relative w-full border-y border-[var(--line)] bg-[var(--panel)]',
          shouldReduceMotion ? 'overflow-x-auto' : 'overflow-hidden',
        )}
      >
          {/* Left & Right Studio Fade Masks */}
          {!shouldReduceMotion && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-[var(--ink)] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-16 bg-gradient-to-l from-[var(--ink)] to-transparent"
              />
            </>
          )}

          <div
            role="region"
            aria-label="Customer review ticker"
            className="aura-marquee-track"
          >
            {[0, 1, 2, 3].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex > 0}
                className="flex shrink-0 divide-x divide-[var(--line)] border-r border-[var(--line)]"
              >
                {SAMPLE_REVIEWS.map((review, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`${dupIndex}-${review.id}`}
                      type="button"
                      aria-pressed={dupIndex === 0 ? isActive : undefined}
                      tabIndex={dupIndex > 0 ? -1 : 0}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'relative w-[270px] sm:w-[320px] shrink-0 text-left flex flex-col justify-between p-4 sm:p-5 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--aura)] focus-visible:outline-offset-[-2px]',
                        isActive
                          ? 'bg-[var(--panel-2)]'
                          : 'bg-[var(--panel)] hover:bg-[var(--panel-2)]/80',
                      )}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--aura)]"
                        />
                      )}

                      <div className="space-y-2.5">
                        <RatingStars rating={review.rating} />
                        <p className="text-xs sm:text-[13px] text-[var(--steel)] line-clamp-2 leading-relaxed">
                          “{review.quote}”
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--line)] flex items-center justify-between gap-2 w-full">
                        <span
                          className={cn(
                            'font-display text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em]',
                            isActive
                              ? 'text-[var(--chrome)]'
                              : 'text-[var(--steel)]',
                          )}
                        >
                          {review.name}
                        </span>
                        <span className="font-display text-[10px] tracking-[0.12em] text-[var(--aura)] uppercase">
                          {review.vehicle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}

export default Reviews;
