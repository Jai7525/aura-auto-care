import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';
import { useSmoothScroll } from '../lib/SmoothScrollProvider';
import { Button } from './Button';

/**
 * Responsive site header with desktop horizontal navigation,
 * active section indicator, scroll-progress hairline, and mobile drawer.
 */
export function Navbar({
  logoRef,
  logoVisible = true,
  isReady = true,
  onMenuOpenChange,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection } = useSmoothScroll();

  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
  }, [menuOpen, onMenuOpenChange]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          !isReady ? 'pointer-events-none' : ''
        } ${
          scrolled || menuOpen
            ? 'bg-[rgba(11,11,13,0.94)] backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-gradient-to-b from-[rgba(11,11,13,0.9)] via-[rgba(11,11,13,0.55)] to-transparent border-b border-transparent'
        }`}
      >
      <div className="aura-container flex h-[76px] lg:h-[84px] items-center justify-between">
        {/* Left: AURA Brand Logo (measured target for intro logo flight) */}
        <a
          href="#home"
          aria-label={`${SITE_CONFIG.brandName} Home`}
          className="group flex items-center gap-3 shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[var(--aura)] focus-visible:outline-offset-4"
        >
          <img
            ref={logoRef}
            src="/images/aura-logo.svg"
            alt="AURA AUTO CARE"
            className={`h-9 sm:h-12 lg:h-[58px] w-auto object-contain transition-opacity duration-150 group-hover:scale-[1.02] ${
              logoVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </a>

        {/* Center/Right: Desktop Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.href === `#${activeSection}`;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative font-display text-xs xl:text-[13px] font-semibold tracking-[0.14em] transition-colors duration-200 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[var(--aura)] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[var(--chrome)] after:w-full'
                    : 'text-[var(--steel)] hover:text-[var(--chrome)] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </motion.nav>

        {/* Right Actions: Desktop Book Now + Mobile/Tablet Controls */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <div className="hidden sm:block">
            <Button href="#contact" size="sm" variant="primary">
              BOOK NOW
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center h-10 w-10 rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel)] text-[var(--chrome)] hover:border-[var(--aura)] hover:text-[var(--aura)] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>
      </div>
      </header>

      {/* Mobile / Tablet Accessible Navigation Drawer (outside header so backdrop-blur doesn't clip fixed position) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 top-[76px] z-40 bg-black/75 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />
        )}

        {menuOpen && (
          <motion.nav
            key="drawer-panel"
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-[76px] bottom-0 z-50 w-full max-w-[320px] bg-[var(--panel)] border-l border-[var(--line)] px-6 py-7 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-1">
              <p className="font-display text-[11px] tracking-[0.2em] text-[var(--aura)] uppercase mb-3">
                {SITE_CONFIG.tagline}
              </p>

              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between py-3.5 border-b border-[var(--line)] font-display text-base font-semibold tracking-[0.12em] text-[var(--chrome)] hover:text-[var(--aura)] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="h-1.5 w-1.5 bg-[var(--line)]" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="pt-6 space-y-3">
              <Button
                href="#contact"
                variant="primary"
                size="md"
                className="w-full"
                onClick={handleLinkClick}
              >
                BOOK NOW
              </Button>
              <p className="text-xs text-[var(--steel)] text-center">
                Clean • Shine • Protect
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
