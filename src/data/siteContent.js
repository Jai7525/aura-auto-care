/**
 * Structured content for AURA AUTO CARE sections.
 * Kept modular so service copy, imagery, and pricing can be updated cleanly.
 */
export const SERVICE_CATEGORIES = [
  { value: 'all', label: 'ALL (08)' },
  { value: 'exterior', label: 'EXTERIOR' },
  { value: 'interior-finish', label: 'INTERIOR & FINISH' },
];

export const SERVICES_LIST = [
  {
    id: 'foam-wash',
    name: 'Foam Wash',
    category: 'exterior',
    categoryLabel: 'EXTERIOR CARE',
    description:
      'Thick pH-neutral snow foam lift softens road grime and dust before contact washing.',
    icon: 'Sparkles',
    image: '/images/services/foam-wash.jpg',
    imageAlt: 'Sedan covered in thick snow foam during pre-wash treatment',
  },
  {
    id: 'pressure-wash',
    name: 'Pressure Wash',
    category: 'exterior',
    categoryLabel: 'EXTERIOR CARE',
    description:
      'Calibrated high-pressure rinse clears mud, wheel-arch buildup, and loose debris safely.',
    icon: 'Droplets',
    image: '/images/services/pressure-wash.jpg',
    imageAlt: 'Detailer rinsing white sedan wheel and bodywork with pressure washer',
  },
  {
    id: 'interior-vacuuming',
    name: 'Interior Vacuuming',
    category: 'interior-finish',
    categoryLabel: 'CABIN DETAIL',
    description:
      'Deep crevice, floor mat, and seat-track suction removes fine dust and everyday grit.',
    icon: 'Wind',
    image: '/images/services/interior-vacuuming.jpg',
    imageAlt: 'Technician vacuuming leather car seats inside luxury cabin',
  },
  {
    id: 'interior-cleaning',
    name: 'Interior Cleaning',
    category: 'interior-finish',
    categoryLabel: 'CABIN DETAIL',
    description:
      'Dashboard, door trims, console, and cabin surfaces wiped down for a fresh satin finish.',
    icon: 'Armchair',
    image: '/images/services/interior-cleaning.jpg',
    imageAlt: 'Detailer wiping dashboard and center console with microfiber cloth',
  },
  {
    id: 'wheel-rim-cleaning',
    name: 'Wheel & Rim Cleaning',
    category: 'exterior',
    categoryLabel: 'EXTERIOR CARE',
    description:
      'Dedicated rim brushes and brake-dust cleaners restore crisp metallic wheel clarity.',
    icon: 'Disc',
    image: '/images/services/wheel-rim-cleaning.jpg',
    imageAlt: 'Detailer brushing multi-spoke alloy wheel and yellow brake caliper with foam',
  },
  {
    id: 'tyre-gloss',
    name: 'Tyre Gloss',
    category: 'exterior',
    categoryLabel: 'EXTERIOR CARE',
    description:
      'Non-sling satin tyre dressing leaves sidewalls deep black, clean, and weather-conditioned.',
    icon: 'Paintbrush',
    image: '/images/services/tyre-gloss.jpg',
    imageAlt: 'Finished glossy black tyre sidewall next to tyre dressing applicator',
  },
  {
    id: 'car-waxing',
    name: 'Car Waxing',
    category: 'interior-finish',
    categoryLabel: 'SURFACE FINISH',
    description:
      'Protective wax layer deepens paint reflections while shielding clear coat from UV and water spots.',
    icon: 'ShieldCheck',
    image: '/images/services/car-waxing.jpg',
    imageAlt: 'Technician hand-applying carnauba wax with yellow applicator pad on red hood',
  },
  {
    id: 'window-cleaning',
    name: 'Window Cleaning',
    category: 'interior-finish',
    categoryLabel: 'SURFACE FINISH',
    description:
      'Streak-free interior and exterior glass treatment for crystal-clear day and night visibility.',
    icon: 'ScanEye',
    image: '/images/services/window-cleaning.jpg',
    imageAlt: 'Detailer cleaning and squeegeeing vehicle side window glass',
  },
];

/**
 * Demonstration pricing packages — update amounts or included items directly here.
 */
export const PACKAGES_LIST = [
  {
    id: 'basic',
    tierCode: 'TIER 01',
    name: 'Basic',
    price: 299,
    currency: '₹',
    summary: 'Foam Wash + Pressure Wash',
    tagline: 'Essential exterior reset for daily drivers.',
    popular: false,
    includes: ['Foam Wash', 'Pressure Wash'],
  },
  {
    id: 'premium',
    tierCode: 'TIER 02',
    name: 'Premium',
    price: 599,
    currency: '₹',
    summary: 'Basic + Interior Vacuuming + Tyre Gloss',
    tagline: 'Balanced exterior shine, satin tyres, and fresh cabin floors.',
    popular: true,
    includes: [
      'Foam Wash',
      'Pressure Wash',
      'Interior Vacuuming',
      'Tyre Gloss',
    ],
  },
  {
    id: 'complete',
    tierCode: 'TIER 03',
    name: 'Complete',
    price: 999,
    currency: '₹',
    summary: 'Premium + Interior Cleaning + Wheel Cleaning + Waxing',
    tagline: 'Full inside-and-out studio treatment with wax protection.',
    popular: false,
    includes: [
      'Foam Wash',
      'Pressure Wash',
      'Interior Vacuuming',
      'Tyre Gloss',
      'Interior Cleaning',
      'Wheel & Rim Cleaning',
      'Car Waxing',
    ],
  },
];

export const PACKAGE_COMPARISON_ROWS = [
  { label: 'Foam Wash', basic: true, premium: true, complete: true },
  { label: 'Pressure Wash', basic: true, premium: true, complete: true },
  { label: 'Interior Vacuuming', basic: false, premium: true, complete: true },
  { label: 'Tyre Gloss', basic: false, premium: true, complete: true },
  { label: 'Interior Cleaning', basic: false, premium: false, complete: true },
  { label: 'Wheel & Rim Cleaning', basic: false, premium: false, complete: true },
  { label: 'Car Waxing', basic: false, premium: false, complete: true },
];

/**
 * Gallery assets — replace placeholder Before/After paths with real studio photos when ready.
 */
export const GALLERY_COMPARISON = {
  title: 'Exterior Wash & Wax Finish Comparison',
  beforeImage: '/images/gallery/placeholder-before.jpg',
  beforeAlt: 'Pre-wash dark sedan with road dust and water spots',
  afterImage: '/images/gallery/placeholder-after.jpg',
  afterAlt: 'Post-wash mirror-gloss black sedan under studio LED lighting',
};

export const GALLERY_SHOWCASE = [
  {
    id: 'wax-finish',
    title: 'Hand Wax & Paint Depth',
    subtitle: 'Surface Sealant',
    image: '/images/services/car-waxing.jpg',
    alt: 'Technician applying carnauba wax onto glossy red hood',
  },
  {
    id: 'wheel-detail',
    title: 'Multi-Spoke Wheel & Caliper Care',
    subtitle: 'Brake Dust Removal',
    image: '/images/services/wheel-rim-cleaning.jpg',
    alt: 'Detailer cleaning alloy wheel spokes and caliper with snow foam brush',
  },
  {
    id: 'cabin-reset',
    title: 'Precision Cabin Vacuuming',
    subtitle: 'Interior Care',
    image: '/images/services/interior-vacuuming.jpg',
    alt: 'Detailer vacuuming black leather seat bolster inside luxury cabin',
  },
];

export const ABOUT_TRUST_POINTS = [
  {
    id: 'eco-friendly',
    title: 'Eco-Friendly Products',
    description:
      'pH-balanced shampoos, gentle degreasers, and clear-coat safe dressings formulated to protect paintwork and reduce water waste.',
    icon: 'Leaf',
  },
  {
    id: 'trained-staff',
    title: 'Trained Staff',
    description:
      'Dedicated detailing technicians following structured two-bucket wash steps, dedicated wheel tools, and swirl-safe microfiber techniques.',
    icon: 'UserCheck',
  },
  {
    id: 'quick-turnaround',
    title: 'Quick Turnaround',
    description:
      'Streamlined bay workflows that deliver thorough exterior and interior care without keeping you waiting half the day.',
    icon: 'Clock',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    description:
      'Final walk-around inspection under studio lighting before handoff so every panel, wheel, and window meets expectations.',
    icon: 'ThumbsUp',
  },
];

/**
 * Sample customer reviews — placeholder content until genuine reviews are provided.
 */
export const SAMPLE_REVIEWS = [
  {
    id: 'sample-1',
    name: 'Arjun M.',
    vehicle: 'Executive Sedan',
    packageUsed: 'Complete Package',
    rating: 5,
    featured: true,
    quote:
      'Dropped my black sedan after a dusty highway run. The snow-foam pre-wash, wheel barrel clean, and hand wax brought back a clean mirror depth without swirl haze.',
  },
  {
    id: 'sample-2',
    name: 'Priya S.',
    vehicle: 'Compact SUV',
    packageUsed: 'Premium Package',
    rating: 5,
    featured: false,
    quote:
      'Quick turnaround and very thorough interior vacuuming. Every seat track and mat edge came back spotless, and the satin tyre finish looked subtle rather than greasy.',
  },
  {
    id: 'sample-3',
    name: 'Rohan K.',
    vehicle: 'Hatchback',
    packageUsed: 'Basic Package',
    rating: 5,
    featured: false,
    quote:
      'Straightforward booking and careful pressure rinsing around the badges and wheel arches. Great routine wash for keeping daily road grime off the clear coat.',
  },
  {
    id: 'sample-4',
    name: 'Neha V.',
    vehicle: 'Luxury Coupe',
    packageUsed: 'Complete Package',
    rating: 5,
    featured: false,
    quote:
      'Clean bay, calm team, and streak-free window glass inside and out. Doing a final walk-around inspection before handing over the keys really stood out.',
  },
];

export const CAR_TYPES = [
  'Hatchback',
  'Sedan',
  'Compact SUV',
  'SUV / MUV',
  'Luxury Sedan / Coupe',
];

export const BOOKING_SERVICES = [
  'Basic Package (₹299)',
  'Premium Package (₹599)',
  'Complete Package (₹999)',
  'Foam Wash',
  'Pressure Wash',
  'Interior Vacuuming & Cleaning',
  'Wheel & Tyre Care',
  'Car Waxing & Glass Care',
];

export const BOOKING_TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];





