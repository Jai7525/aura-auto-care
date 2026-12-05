/**
 * Central configuration for AURA AUTO CARE.
 */
const STUDIO_ADDRESS =
  '42, Anna Salai, Thiru Vi Ka Kudiyiruppu, Teynampet, Chennai, Tamil Nadu 600018';

export const SITE_CONFIG = {
  brandName: 'AURA AUTO CARE',
  shortBrand: 'AURA',
  tagline: 'CLEAN • SHINE • PROTECT',
  whatsappNumber: '918925331698',
  whatsappPrefill:
    'Hello AURA AUTO CARE, I would like to book a car wash / detailing session.',
  phoneDisplay: '+91 89253 31698',
  phoneHref: 'tel:+918925331698',
  address: STUDIO_ADDRESS,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(STUDIO_ADDRESS)}&z=15&output=embed`,
  mapsLinkUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO_ADDRESS)}`,
};

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PACKAGES', href: '#packages' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'ABOUT', href: '#about' },
  { label: 'REVIEWS', href: '#reviews' },
  { label: 'CONTACT', href: '#contact' },
];

export function buildWhatsAppUrl(customMessage = SITE_CONFIG.whatsappPrefill) {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
