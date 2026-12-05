import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { BookingForm } from '../features/booking/BookingForm';
import { Button } from '../components/Button';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 7 — Contact & Booking
 * Concierge split intake paired with AURA AUTO CARE contact details and embedded Google Map.
 */
export function Contact({ selectedService }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal-anim', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[var(--ink)] py-16 sm:py-20 lg:py-24"
    >
      <div className="aura-container">
        <div className="contact-reveal-anim max-w-xl mb-10 sm:mb-12">
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-chrome-metallic"
          >
            Contact &amp; Booking
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--steel)] leading-relaxed">
            Reserve a wash bay slot or send your preferred package straight to our desk via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-start">
          {/* Left: Validated Booking Form */}
          <div className="contact-reveal-anim lg:col-span-7">
            <BookingForm selectedService={selectedService} />
          </div>

          {/* Right: Studio Contact & Location Panel */}
          <aside
            aria-label="Studio Contact Details"
            className="contact-reveal-anim lg:col-span-5 border border-[var(--line)] bg-[var(--panel)] rounded-[var(--radius-card)] overflow-hidden"
          >
            <div className="p-5 sm:p-7 space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold uppercase tracking-[0.06em] text-[var(--chrome)]">
                  Studio Desk
                </h3>
                <p className="mt-1 text-xs text-[var(--steel)]">
                  Call, message on WhatsApp, or visit our bay at Teynampet, Chennai.
                </p>
              </div>

              <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
                {/* Phone Number */}
                <div className="flex items-start gap-3.5 py-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel-2)] text-[var(--aura)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
                      Phone Number
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-0.5 inline-block text-sm font-medium text-[var(--chrome)] hover:text-[var(--aura)] transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Desk */}
                <div className="flex items-start justify-between gap-3.5 py-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel-2)] text-[#25D366]">
                      <WhatsAppIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
                        WhatsApp Desk
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--chrome)]">
                        Direct click-to-chat booking
                      </p>
                    </div>
                  </div>
                  <Button
                    href={buildWhatsAppUrl()}
                    external
                    variant="secondary"
                    size="sm"
                    className="shrink-0"
                  >
                    Chat
                  </Button>
                </div>

                {/* Studio Address */}
                <div className="flex items-start justify-between gap-3.5 py-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel-2)] text-[var(--aura)]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--chrome)] leading-snug">
                        {SITE_CONFIG.address}
                      </p>
                    </div>
                  </div>
                  <a
                    href={SITE_CONFIG.mapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open AURA AUTO CARE location in Google Maps"
                    className="shrink-0 inline-flex items-center gap-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--aura)] hover:underline pt-1"
                  >
                    Directions
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden border border-[var(--line)] bg-[var(--ink)] rounded-[var(--radius-sharp)]">
                <iframe
                  title="AURA AUTO CARE Location Map"
                  src={SITE_CONFIG.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-85"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;
