export const BUSINESS_INFO = {
  name: 'Clayton Pressure Washing',
  brandTitle: 'Clayton Pressure & Soft Washing',
  phoneDisplay: '(919) 698-3669',
  phoneHref: 'tel:+19196983669',
  city: 'Clayton, NC',
  serviceArea: 'Clayton, Garner, Smithfield, Knightdale & Johnston County, NC',
  hours: 'Mon – Sat: 7:30 AM – 6:30 PM',
  guaranteeBadge: '100% Satisfaction Guarantee',
  facebookLabel: 'Trusted Local Clayton Service',
  email: 'estimates@claytonpressurewashing.com',
};

export const HOME_STORIES = [
  { id: '1-story', label: '1 Story', multiplier: 1.0, note: 'Single-level ranch or bungalow' },
  { id: '2-story', label: '2 Stories', multiplier: 1.18, note: 'Standard two-story home' },
  { id: '3-story', label: '3 Stories / Walkout', multiplier: 1.35, note: 'High-reach soft wash setup' },
];

export const SIDING_TYPES = [
  { id: 'vinyl', label: 'Vinyl Siding', ratePerSqFt: 0.13, method: 'Low-Pressure Soft Wash' },
  { id: 'brick', label: 'Brick / Stone', ratePerSqFt: 0.15, method: 'Gentle Masonry Rinse' },
  { id: 'hardie', label: 'Fiber Cement / Hardie', ratePerSqFt: 0.14, method: 'Biodegradable Soft Wash' },
  { id: 'stucco', label: 'Stucco / Painted Wood', ratePerSqFt: 0.16, method: 'Ultra-Low PSI Treatment' },
];

export const SOIL_LEVELS = [
  { id: 'light', label: 'Light Dust & Pollen', multiplier: 1.0, badge: 'Annual Refresh' },
  { id: 'moderate', label: 'Green Algae & Shade Mildew', multiplier: 1.12, badge: 'Most Common in NC' },
  { id: 'heavy', label: 'Heavy Oxidation / Multi-Year Buildup', multiplier: 1.24, badge: 'Deep Restorative Wash' },
];

export const QUOTE_ADDONS = [
  {
    id: 'driveway',
    name: 'Concrete Driveway & Front Walkway',
    desc: 'Commercial rotary surface cleaner removes black tire marks, red clay, and algae.',
    price: 135,
    popular: true,
  },
  {
    id: 'pool-patio',
    name: 'Pool Patio & Backyard Hardscape',
    desc: 'Slip-safe deep clean for concrete pool decks, pavers, and screened-porch slabs.',
    price: 120,
    popular: true,
  },
  {
    id: 'deck-fence',
    name: 'Deck or Vinyl Privacy Fence Wash',
    desc: 'Gentle wash to lift green moss and grime without splintering wood or scarring vinyl.',
    price: 110,
    popular: false,
  },
  {
    id: 'gutters',
    name: 'Exterior Gutter Brightening',
    desc: 'Removes stubborn tiger-striping oxidation streaks from aluminum gutters & fascia.',
    price: 85,
    popular: false,
  },
];

export const BEFORE_AFTER_ITEMS = [
  {
    id: 'vinyl-siding',
    category: 'Vinyl Siding',
    title: 'North-Facing Vinyl Siding Soft Wash',
    location: 'Flowers Plantation • Clayton, NC',
    sqFt: '2,650 sq ft home',
    method: '60 PSI Biodegradable Soft Wash',
    turnaround: '95 Minutes',
    beforeLabel: 'Before: Green Algae & Pollen',
    afterLabel: 'After: Bright Crisp Vinyl',
    summary:
      'North-facing vinyl siding traps Carolina humidity and green algae under lap seams. Our low-pressure soft wash neutralizes organic spores at the root without forcing water behind siding panels.',
    beforeImage: '/images/siding-before.jpg',
    afterImage: '/images/siding-clean.jpg',
    highlightStat: 'Zero high-pressure damage',
  },
  {
    id: 'concrete-driveway',
    category: 'Concrete Driveways',
    title: 'Two-Car Concrete Driveway & Walkway',
    location: 'Riverwood Athletic Club • Clayton, NC',
    sqFt: '1,180 sq ft concrete',
    method: 'Rotary Surface Cleaner + Post-Treat',
    turnaround: '75 Minutes',
    beforeLabel: 'Before: Dark Mildew & Red Clay',
    afterLabel: 'After: Uniform Bright Concrete',
    summary:
      'Zebra-striped wand marks ruin curb appeal. We pair commercial whisper-wash rotary cleaners with an algicidal post-treatment so your Clayton driveway stays bright months longer.',
    beforeImage: '/images/driveway-before.jpg',
    afterImage: '/images/driveway-clean.jpg',
    highlightStat: 'Streak-free uniform finish',
  },
  {
    id: 'pool-patio',
    category: 'Pool Patios',
    title: 'Backyard Pool Deck & Coping Restoration',
    location: 'East Clayton / Hwy 42 Corridor',
    sqFt: '840 sq ft pool deck',
    method: 'Pool-Safe Soft Wash & Rinse',
    turnaround: '80 Minutes',
    beforeLabel: 'Before: Slick Moss & Staining',
    afterLabel: 'After: Slip-Safe Bright Deck',
    summary:
      'Poolside concrete and travertine develop slick dark biofilm that turns into a slip hazard. Our pool-safe treatment lifts algae cleanly while protecting surrounding landscaping and pool water balance.',
    beforeImage: '/images/pool-patio-before.jpg',
    afterImage: '/images/pool-patio-clean.jpg',
    highlightStat: 'Plant & pool-water safe',
  },
];

export const RESIDENTIAL_SERVICES = [
  {
    id: 'house-washing',
    title: 'Soft Wash House Washing',
    tag: 'Signature Service',
    priceRange: '$189 – $420',
    image: '/images/siding-clean.jpg',
    description:
      'Gentle 60 PSI biodegradable soft washing engineered for vinyl siding, brick, Hardie board, and stucco without risking window seals or oxidation streaks.',
    bullets: [
      'Kills green algae, mildew, and spider webs at the root',
      'Pre-wet and rinse protection for every flower bed & shrub',
      'Covers soffits, fascia, porch ceilings, and trim lines',
    ],
  },
  {
    id: 'driveways-concrete',
    title: 'Concrete Driveways & Sidewalks',
    tag: 'Curb Appeal',
    priceRange: '$135 – $295',
    image: '/images/driveway-clean.jpg',
    description:
      'Commercial rotary surface cleaning paired with an algicidal post-treatment that erases embedded NC red clay, tire marks, and dark organic grime.',
    bullets: [
      'Even, zero-wand-mark rotary cleaning pattern',
      'Curbs, entry steps, and front walkways included',
      'Optional concrete degreasing for oil spots',
    ],
  },
  {
    id: 'pool-patios',
    title: 'Pool Patios, Decks & Hardscapes',
    tag: 'Backyard Ready',
    priceRange: '$120 – $280',
    image: '/images/pool-patio-clean.jpg',
    description:
      'Restore brushed concrete pool decks, travertine pavers, screened porches, and composite or wood decks before weekend entertaining.',
    bullets: [
      'Removes slippery algae and leaf tannin stains',
      'Carefully controlled pressure safe for grout and pavers',
      'Poolside-safe biodegradable detergents',
    ],
  },
];

export const COMMERCIAL_CAPABILITIES = [
  {
    id: 'storefronts',
    title: 'Retail Storefronts & Main Street Facades',
    desc: 'Low-pressure soft washing for brick, EIFS stucco, metal panels, and awnings along Hwy 70, Downtown Clayton, and shopping centers.',
    metrics: 'Off-hours & early morning scheduling',
  },
  {
    id: 'hoa-multifamily',
    title: 'HOA Clubhouses, Townhomes & Apartments',
    desc: 'Uniform multi-building soft washing, breezeway sanitization, pool deck cleaning, and sidewalk safety maintenance for Clayton property managers.',
    metrics: 'Multi-building volume rates',
  },
  {
    id: 'restaurants-patios',
    title: 'Restaurants, Drive-Thrus & Outdoor Seating',
    desc: 'Hot-water surface degreasing for dumpster pads, drive-thru lanes, and high-traffic concrete patios to pass health & brand inspections.',
    metrics: 'Degreasing & odor control',
  },
  {
    id: 'offices-medical',
    title: 'Medical Parks, Offices & Churches',
    desc: 'Quiet, professional exterior cleaning for clinics, office buildings, and campuses with full liability coverage and zero business disruption.',
    metrics: 'Insured & COI ready',
  },
];

export const SERVICE_TIME_SLOTS = [
  { id: 'morning', label: 'Morning Window', time: '8:00 AM – 11:00 AM', spots: 'Best for full sun drying' },
  { id: 'midday', label: 'Midday Window', time: '11:30 AM – 2:30 PM', spots: 'Same-day turnaround' },
  { id: 'afternoon', label: 'Afternoon Window', time: '3:00 PM – 6:00 PM', spots: 'After-work walkthroughs' },
];

export const TESTIMONIALS = [
  {
    name: 'Hannah M.',
    neighborhood: 'Flowers Plantation, Clayton',
    service: '2,400 sq ft Vinyl House Wash + Driveway',
    quote:
      'Used the square footage calculator on my phone while sitting in the driveway, booked a Thursday morning slot in two minutes, and our north-facing siding looks brand new.',
  },
  {
    name: 'Derek T.',
    neighborhood: 'Riverwood, Clayton',
    service: 'Pool Patio & Concrete Restoration',
    quote:
      'The green algae around our pool coping was getting slick. Clayton Pressure & Soft Washing showed up right on time and didn’t leave a single mark on our patio furniture or plants.',
  },
  {
    name: 'Carla R.',
    neighborhood: 'Downtown Clayton Business Owner',
    service: 'Commercial Building Soft Wash & Sidewalk',
    quote:
      'They soft-washed our brick storefront and awning before 8 AM so we opened to spotless concrete and bright trim without interrupting a single customer.',
  },
];

export const PROCESS_FAQS = [
  {
    q: 'Why is soft washing safer than high-pressure washing for vinyl siding?',
    a: 'High pressure (3,000+ PSI) can dent aluminum, scar vinyl, blow out window seals, and trap moisture behind lap siding. Soft washing uses garden-hose pressure (~60 PSI) combined with biodegradable cleansers that safely dissolve algae, mold, and mildew.',
  },
  {
    q: 'How accurate is the instant square footage estimate calculator?',
    a: 'For standard Clayton homes, our calculator is typically within 5–10% of the final invoice. After you submit your preferred time slot, we confirm exact roofline access and any special stain treatments upfront before washing begins.',
  },
  {
    q: 'Do I need to be home during my scheduled appointment?',
    a: 'No! As long as windows are closed and we have access to an outdoor water spigot, our crew can complete the exterior wash and text you crisp before-and-after photos upon completion.',
  },
  {
    q: 'What does your 100% Satisfaction Guarantee cover?',
    a: 'You don’t pay until you’re thrilled with the results. If any spot on your siding, driveway, or pool patio isn’t up to standard, let us know and we’ll re-treat it promptly at zero cost.',
  },
];
