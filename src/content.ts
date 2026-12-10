/**
 * All website copy lives here, so a rebrand or a price change means editing this one file.
 *
 * PLACEHOLDER = not confirmed by the client yet. Replace before going live.
 */

export const site = {
  brand: 'Slab & Sand',
  parent: 'Ekadanta Architects',
  url: 'https://slabandsand.com', // PLACEHOLDER: domain not bought yet
  title: 'Slab & Sand: home construction in Guntur, Vijayawada, Tadepalli and Mangalagiri',
  description:
    'Build your house with stage-by-stage photo updates, escrow-protected payments and lab-tested materials. Home construction, architecture, interiors and waterproofing across Guntur, Vijayawada, Tadepalli and Mangalagiri.',
  phone: '+91 00000 00000', // PLACEHOLDER
  phoneHref: 'tel:+910000000000', // PLACEHOLDER
  whatsapp: '910000000000', // PLACEHOLDER: digits only, with country code
  whatsappText: 'Hi Slab & Sand, I would like to discuss building my house.',
  email: 'hello@slabandsand.com', // PLACEHOLDER
  cities: ['Guntur', 'Vijayawada', 'Tadepalli', 'Mangalagiri'],
};

export const nav = [
  { label: 'Packages', href: '#packages' },
  { label: 'How it works', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'FAQ', href: '#faq' },
];

export const hero = {
  eyebrow: 'Home construction · Guntur & Vijayawada',
  titleSoft: 'From plot',
  titleStrong: 'to keys,',
  titleSoft2: 'every stage',
  titleStrong2: 'in your hands.',
  sub: 'You keep your job. We build your home, and you see every stage of it on your phone.',
  cta: 'Get a free quote',
  scrollHint: 'Scroll to watch a home being built',
  finaleTitle: 'Your home.',
  finaleTitleSoft: 'Handed over.',
  finaleSub: 'No chasing calls. No surprises in the bill.',
};

/** One entry per image in /public/images/build (stage-N-1920.webp and stage-N-m.webp, a square cut for phones). */
export const stages = [
  {
    no: '01',
    title: 'Plot marked',
    line: 'Site visit, soil check and marking done before any money moves.',
    alt: 'Empty corner plot with the house outline marked in white lime lines',
  },
  {
    no: '02',
    title: 'Foundation',
    line: 'Footings and plinth cast. You get photos the same evening.',
    alt: 'Concrete plinth with steel rods rising at each column position',
  },
  {
    no: '03',
    title: 'Ground-floor columns',
    line: 'Steel checked against the drawing before every pour.',
    alt: 'One-storey concrete columns with steel lap bars and wooden shuttering',
  },
  {
    no: '04',
    title: 'First-floor slab',
    line: 'Steel and concrete tested by an independent lab. Report shared with you.',
    alt: 'First-floor slab supported by steel props, first-floor columns being cast',
  },
  {
    no: '05',
    title: 'Roof slab',
    line: 'Payment released only after the stage is verified on site.',
    alt: 'Full concrete frame of a two-storey house with the roof slab cast',
  },
  {
    no: '06',
    title: 'Brickwork',
    line: 'Walls, doors and windows on schedule, with any delay explained in writing.',
    alt: 'Red brick walls between the concrete frame with bamboo scaffolding',
  },
  {
    no: '07',
    title: 'Your home',
    line: 'Finished, cleaned and handed over with every document in order.',
    alt: 'Finished modern two-storey house in cream and sand tones at golden hour',
  },
];

export const trust = [
  {
    icon: 'shield',
    title: 'Escrow-protected payments',
    text: 'Your money is released stage by stage, only after the work is checked.', // PLACEHOLDER: confirm escrow setup
  },
  {
    icon: 'flask',
    title: 'Lab-tested materials',
    text: 'Steel and concrete tested by an independent lab, with the report shared with you.',
  },
  {
    icon: 'camera',
    title: 'Photo updates every stage',
    text: 'Photos, videos and the next date on your phone. No need to call the site.',
  },
  {
    icon: 'handshake',
    title: 'One team accountable',
    text: 'Whoever lays the bricks, we answer to you for all of it.',
  },
];

export const stats = [
  { value: 4, suffix: '', label: 'cities served' },
  { value: 7, suffix: '', label: 'build stages you can follow' },
  { value: 1, suffix: '', label: 'team answerable to you' },
];

export const process = [
  {
    no: '01',
    title: 'Free consultation',
    text: 'Share your plot and budget. We visit the site and explain what is possible.',
  },
  {
    no: '02',
    title: 'Design and estimate',
    text: 'Our architects draw your plan and 3D views, with an itemised estimate. No hidden lines.',
  },
  {
    no: '03',
    title: 'Agreement and schedule',
    text: 'Stage-wise payments and dates are agreed in writing before work starts.',
  },
  {
    no: '04',
    title: 'Build and track',
    text: 'Each stage is checked on site. You get photos and the next date, then the stage payment is released.',
  },
  {
    no: '05',
    title: 'Handover',
    text: 'Final walk-through, snag fixes and every document handed to you.',
  },
];

/**
 * PLACEHOLDER: package names, prices, brands and specs must come from the client.
 * Prices are working figures from the planning call (around ₹2,000–2,300 per sq ft).
 * Each package lists the same spec groups, in the same order, like Brick & Bolt.
 * Keep each spec to a few words: they show as small chips. Brands are still to be confirmed.
 */
export const specGroups = [
  { key: 'design', label: 'Design and approvals', icon: 'ruler' },
  { key: 'structure', label: 'Structure', icon: 'bricks' },
  { key: 'kitchen', label: 'Kitchen', icon: 'kitchen' },
  { key: 'bathroom', label: 'Bathroom', icon: 'bath' },
  { key: 'doors', label: 'Doors and windows', icon: 'door' },
  { key: 'painting', label: 'Painting', icon: 'paint' },
  { key: 'flooring', label: 'Flooring', icon: 'tiles' },
  { key: 'electrical', label: 'Electrical', icon: 'bolt' },
  { key: 'plumbing', label: 'Plumbing', icon: 'droplet' },
  { key: 'others', label: 'Waterproofing and care', icon: 'shield' },
] as const;

type SpecKey = (typeof specGroups)[number]['key'];
type Pkg = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  featured: boolean;
  highlights: string[];
  specs: Record<SpecKey, string[]>;
};

export const packages: { note: string; estimateNote: string; items: Pkg[] } = {
  note: 'Price per sq ft of built-up area, including GST. Final price depends on your plot, design and floors.', // PLACEHOLDER
  estimateNote: 'Indicative estimate. Your itemised quote comes after a free site visit.',
  items: [
    {
      id: 'essential',
      name: 'Essential',
      price: 1950,
      tagline: 'Strong and simple, for a first home.',
      featured: false,
      highlights: ['M20 concrete, Fe 550D steel', 'Vitrified tiles up to ₹50/sq ft', '10 ft ceiling'],
      specs: {
        design: ["2D plan", "Basic 3D elevation", "Approval help"],
        structure: ["Fe 550D steel", "53-grade cement", "M20 concrete", "9\"/4\" red bricks", "10 ft ceiling"],
        kitchen: ["Granite counter", "Tiles ₹40/sq ft", "Steel sink"],
        bathroom: ["Tiles to 7 ft", "Fittings ₹25k/bath", "CPVC pipes"],
        doors: ["Teak-finish main door", "Flush inner doors", "Aluminium windows"],
        painting: ["Tractor emulsion inside", "Exterior emulsion"],
        flooring: ["Vitrified ₹50/sq ft", "Granite stairs"],
        electrical: ["FR copper wiring", "Modular switches"],
        plumbing: ["1,000 L tank", "6,000 L sump", "ISI pipes"],
        others: ["Terrace waterproofing", "Anti-termite", "Stage-wise site visits"],
      },
    },
    {
      id: 'comfort',
      name: 'Comfort',
      price: 2100,
      tagline: 'The balance most families choose.',
      featured: true,
      highlights: ['M20 concrete, Fe 550D steel', 'Vitrified tiles up to ₹80/sq ft', 'Astral or equivalent pipes'],
      specs: {
        design: ["2D plan", "3D elevation", "Electrical + plumbing drawings", "Approval help"],
        structure: ["Fe 550D steel", "53-grade cement", "M20 concrete", "9\"/4\" red bricks", "10 ft ceiling"],
        kitchen: ["Granite counter", "Tiles ₹60/sq ft", "Sink with drainboard"],
        bathroom: ["Tiles to 7 ft", "Fittings ₹40k/bath", "Astral pipes"],
        doors: ["Teak frame main door", "Laminate inner doors", "Aluminium windows"],
        painting: ["Premium emulsion inside", "Weatherproof outside"],
        flooring: ["Vitrified ₹80/sq ft", "Granite stairs"],
        electrical: ["FR copper wiring", "Modular switches", "Inverter wiring"],
        plumbing: ["1,500 L tank", "8,000 L sump", "Astral pipes"],
        others: ["Full waterproofing", "Anti-termite", "Stage-wise site visits"],
      },
    },
    {
      id: 'signature',
      name: 'Signature',
      price: 2200,
      tagline: 'Better finishes, more design freedom.',
      featured: false,
      highlights: ['M25 concrete, Fe 550D steel', 'Large tiles up to ₹120/sq ft', 'UPVC windows, 10.5 ft ceiling'],
      specs: {
        design: ["2D plan", "Two 3D elevations", "Living + kitchen 3D", "Approval help"],
        structure: ["Fe 550D steel", "53-grade cement", "M25 concrete", "9\"/4\" red bricks", "10.5 ft ceiling"],
        kitchen: ["Quartz counter", "Tiles ₹90/sq ft", "Premium sink"],
        bathroom: ["Full-height tiles", "Fittings ₹60k/bath", "Astral pipes"],
        doors: ["Teak main door", "Membrane inner doors", "UPVC windows"],
        painting: ["Luxury emulsion inside", "Textured front"],
        flooring: ["Large tiles ₹120/sq ft", "Granite stairs"],
        electrical: ["FR copper wiring", "Premium switches", "EV charging point"],
        plumbing: ["2,000 L tank", "10,000 L sump", "Rainwater pit"],
        others: ["Full waterproofing", "Anti-termite", "Dedicated engineer"],
      },
    },
    {
      id: 'elite',
      name: 'Elite',
      price: 2300,
      tagline: 'Premium materials throughout.',
      featured: false,
      highlights: ['M25 concrete, Fe 550D steel', 'Marble or wooden flooring options', 'Full 3D interiors, 11 ft ceiling'],
      specs: {
        design: ["2D plan", "Three 3D elevations", "Full 3D interiors", "Vastu review"],
        structure: ["Fe 550D steel", "53-grade cement", "M25 concrete", "9\"/4\" red bricks", "11 ft ceiling"],
        kitchen: ["Quartz counter", "Modular base units", "Double-bowl sink"],
        bathroom: ["Full-height tiles", "Fittings ₹90k/bath", "Glass shower"],
        doors: ["Designer teak door", "Veneer inner doors", "Premium UPVC"],
        painting: ["Luxury emulsion", "Feature walls", "Textured outside"],
        flooring: ["Marble or wood ₹180/sq ft", "Marble stairs"],
        electrical: ["FR copper wiring", "Designer switches", "Automation-ready", "Solar + EV"],
        plumbing: ["2,000 L tank", "12,000 L sump", "Rainwater pit"],
        others: ["Full waterproofing", "Anti-termite", "Dedicated engineer"],
      },
    },
  ],
};

export const services = [
  { icon: 'ruler', title: 'Architecture', text: 'Plans, elevations, 3D views and approvals, from the Ekadanta Architects team.' },
  { icon: 'sofa', title: 'Interiors', text: 'Kitchens, wardrobes and full-home interiors, designed around how your family lives.' },
  { icon: 'droplet', title: 'Waterproofing', text: 'Roofs, bathrooms and basements sealed properly, so leaks never start.' },
  { icon: 'bricks', title: 'Material contracts', text: 'Full construction at a fixed price per sq ft, with the brands written down.' },
];

export const audience = {
  title: 'Built for people who can’t be on site every day',
  items: [
    { title: 'Government employees', text: 'Teachers, MPDOs, MEOs and DEOs with fixed hours and no time for site visits.' },
    { title: 'Working couples', text: 'Both of you at work from 8 to 4? Your home still moves forward, and you see it.' },
    { title: 'Families working away', text: 'In Hyderabad, Bengaluru or abroad, building a home back in Guntur or Vijayawada.' },
  ],
};

/** PLACEHOLDER: confirm names, status and photos with the client. Taken from the planning call. */
export const projects = [
  { type: 'Independent house', place: 'Pothuru', status: 'Completed' },
  { type: 'Apartment', place: 'Vijayawada', status: 'In progress' },
  { type: 'Apartment', place: 'Guntur', status: 'Starting soon' },
];

export const faqs = [
  {
    q: 'How much does it cost to build a house?',
    a: 'It depends on your plot, design and package. Most homes we discuss fall between ₹50 lakh and ₹1 crore. After a free site visit we give you an itemised estimate, with every material and brand written down.',
  },
  {
    q: 'What is the difference between the packages?',
    a: 'The structure is equally strong in every package: the same steel grade, cement grade and wall thickness. Higher packages add better finishes (tiles, fittings, doors, paint), more design work and extras like EV charging. Open “What’s included” under each package to compare.',
  },
  {
    q: 'Can I upgrade just one item, like tiles or doors?',
    a: 'Yes. Pick the package closest to what you want, and we price the upgrade separately in your itemised quote. You only pay for what you change.',
  },
  {
    q: 'How do payments work?',
    a: 'You pay stage by stage, as agreed in writing before work starts. Each stage is checked on site and shared with you in photos before its payment is released.',
  },
  {
    q: 'How long does construction take?',
    a: 'A typical G+1 home takes 8 to 12 months, depending on size and approvals. You get the full schedule up front, and any change is explained in writing.',
  },
  {
    q: 'Do I need to visit the site?',
    a: 'Only if you want to. You receive photos, videos and the next date at every stage, and you’re always welcome to visit.',
  },
  {
    q: 'Do you handle plan approvals?',
    a: 'Yes. Our architects prepare the drawings and help you through the approvals needed for your plot.',
  },
];

export const enquiry = {
  title: 'Tell us about your plot',
  sub: 'We’ll call you back within one working day to plan a free site visit.',
  services: ['Full house construction', 'Architecture and design', 'Interiors', 'Waterproofing', 'Not sure yet'],
  success: 'Thank you. We’ve received your details and will call you within one working day.',
  error: 'That didn’t go through. Please try again, or message us on WhatsApp.',
};
