import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { useFloatingVisibility } from '../hooks/useFloatingVisibility';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Icon-only floating WhatsApp button.
 * Hidden during Intro (App gate) and automatically fades out when #contact or footer
 * is in view. On mobile (<640px), yields to the split BookingBar dock once scrolled.
 */
export function WhatsAppButton() {
  const { pastHero, nearBottom } = useFloatingVisibility();
  const visible = !nearBottom;
  const mobileDocked = pastHero && !nearBottom;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with AURA AUTO CARE on WhatsApp"
          title="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.86 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 ${
            mobileDocked ? 'hidden sm:flex' : 'flex'
          } h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#25D366] text-white border border-[#25D366] shadow-[0_8px_24px_rgba(0,0,0,0.6)] hover:scale-105 hover:bg-[#2be06f] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--aura)] focus-visible:outline-offset-3`}
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export default WhatsAppButton;
