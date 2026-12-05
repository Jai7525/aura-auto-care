import React from 'react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';

export function Footer({ onReplayIntro }) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--panel)] py-10 sm:py-12">
      <div className="aura-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-8 border-b border-[var(--line)]">
          {/* Column 1: Brand */}
          <div className="md:col-span-5 space-y-3">
            <img
              src="/images/aura-logo.svg"
              alt="AURA AUTO CARE"
              className="h-9 w-auto object-contain"
            />
            <p className="font-display text-xs tracking-[0.22em] text-[var(--steel)] uppercase">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--steel)]/85">
              Precision foam washing, deep cabin sanitization, and gloss-restoring paint protection.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--aura)] mb-3">
              Navigation
            </h3>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-xs font-medium tracking-[0.14em] text-[var(--steel)] hover:text-[var(--aura)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Studio & Actions */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--aura)] mb-3">
              Studio
            </h3>
            <div>
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-display text-sm font-semibold tracking-[0.06em] text-[var(--chrome)] hover:text-[var(--aura)] transition-colors"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <div>
              <a
                href={SITE_CONFIG.mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block max-w-xs text-xs leading-relaxed text-[var(--steel)] hover:text-[var(--chrome)] transition-colors"
              >
                {SITE_CONFIG.address}
              </a>
            </div>
            {onReplayIntro && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--steel)] hover:text-[var(--aura)] transition-colors cursor-pointer"
                >
                  Replay Intro
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--steel)]/80">
          <p>{SITE_CONFIG.brandName} — Premium Automotive Car Wash &amp; Detailing</p>
          <p>Teynampet, Chennai, TN 600018</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
