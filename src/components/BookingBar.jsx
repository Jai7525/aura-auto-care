import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { useFloatingVisibility } from '../hooks/useFloatingVisibility';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Sticky mobile bottom conversion dock (<640px).
 * Combines the primary Book Now CTA and WhatsApp icon side-by-side after
 * scrolling past the hero, and hides smoothly at #contact / footer.
 */
export function BookingBar() {
  const { pastHero, nearBottom } = useFloatingVisibility();
  const visible = pastHero && !nearBottom;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 sm:hidden bg-[rgba(11,11,13,0.95)] backdrop-blur-md border-t border-[var(--line)] px-4 py-2.5"
        >
          <div className="flex items-center gap-2.5">
            <Button
              href="#contact"
              variant="primary"
              size="md"
              className="flex-1"
            >
              <CalendarCheck className="h-4 w-4" />
              BOOK NOW
            </Button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with AURA AUTO CARE on WhatsApp"
              title="Chat on WhatsApp"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] bg-[#25D366] text-white border border-[#25D366] hover:bg-[#2be06f] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--aura)] focus-visible:outline-offset-2"
            >
              <WhatsAppIcon className="h-6 w-6" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BookingBar;
