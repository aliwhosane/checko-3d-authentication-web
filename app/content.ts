// Site copy in one place. Wording comes from Checko-Homepage-Concepts.html and the approved hero.

export const site = {
  name: 'Checko',
  url: 'https://checko.ai',
  title: 'Checko | Scan it. Know it’s genuine.',
  description:
    'Checko protects products with tactile 3D labels made of randomly set ink. Anyone can verify a product in seconds with a smartphone. Born at IIT Kanpur.',
  tagline: 'The fingerprint of things.',
};

export type NavLink = { href: string; label: string; note?: string; icon?: string };
export type NavItem = {
  href: string; label: string;
  overview?: string;                 // the "… overview →" link at the top of the panel
  cols?: NavLink[];                  // the panel's link list
  feature?: { href: string; tag: string; title: string; note: string };
};

export const nav: NavItem[] = [
  {
    href: '/solutions', label: 'Solutions', overview: '/solutions',
    cols: [
      { href: '/solutions#authenticate', label: 'Checko Authenticate', note: 'Prove a product is genuine', icon: 'shield' },
      { href: '/solutions#engage', label: 'Checko Engage', note: 'Talk to the buyer after the scan', icon: 'chat' },
      { href: '/solutions#trace', label: 'Checko Trace', note: 'Follow it from line to shelf', icon: 'route' },
      { href: '/solutions#insights', label: 'Checko Insights', note: 'What every scan tells you', icon: 'chart' },
      { href: '/features#label', label: 'Packaging and labels', note: 'Formats, sizes and placement', icon: 'grid' },
    ],
    feature: { href: '/solutions', tag: 'Start here', title: 'One scan. Four answers.', note: 'See how the four products work together.' },
  },
  {
    href: '/how-it-works', label: 'Technology', overview: '/how-it-works',
    cols: [
      { href: '/how-it-works', label: 'How it works', note: '2D vs 3D, PUF, the AI engine', icon: 'layers' },
      { href: '/features', label: 'Features', note: 'Label, app, platform and security', icon: 'grid' },
      { href: '/features#label', label: 'Product portfolio', note: 'Labels, tags, tapes, seals, documents', icon: 'tag' },
      { href: '#knowledge', label: 'Comparison', note: 'Hologram vs QR vs CDP vs Checko', icon: 'compare' },
    ],
    feature: { href: '#knowledge', tag: 'Comparison', title: 'Why most marks fail', note: 'Eleven technologies, two questions each.' },
  },
  {
    href: '/industries', label: 'Industries', overview: '/industries',
    cols: [
      { href: '/industries#fmcg', label: 'FMCG and staples', icon: 'box' },
      { href: '/industries#pharma', label: 'Pharma', icon: 'pill' },
      { href: '/industries#apparel', label: 'Apparel and textile', icon: 'tag' },
      { href: '/industries#automotive', label: 'Automotive and lubricants', icon: 'bolt' },
      { href: '/industries#agro', label: 'Agriculture', icon: 'leaf' },
      { href: '/industries', label: 'All industries', note: 'Sixteen categories', icon: 'grid' },
    ],
  },
  {
    href: '#knowledge', label: 'Knowledge Centre', overview: '#knowledge',
    cols: [
      { href: '#knowledge', label: 'Case studies', note: 'How brands rolled it out', icon: 'book' },
      { href: '#knowledge', label: 'Blog', note: 'Articles by industry', icon: 'pen' },
      { href: '#knowledge', label: 'White papers', note: 'In-depth guides to download', icon: 'doc' },
      { href: '#knowledge', label: 'Comparison', note: 'How the technologies compare', icon: 'compare' },
      { href: '/how-it-works#faq', label: 'FAQ', note: 'Answers to common questions', icon: 'help' },
    ],
    feature: { href: '#knowledge', tag: 'Comparison', title: 'Why holograms and QR codes fail', note: 'And what works instead. Read the comparison.' },
  },
  {
    href: '/about', label: 'Company', overview: '/about',
    cols: [
      { href: '/about', label: 'About Checko', note: 'Born at IIT Kanpur', icon: 'spark' },
      { href: '#problem', label: 'The problem we solve', note: 'What counterfeiting costs', icon: 'warn' },
      { href: '/contact', label: 'Contact us', note: 'Demo, samples, visit', icon: 'chat' },
      { href: '/contact', label: 'Careers', icon: 'user' },
      { href: '/contact', label: 'Events and press', icon: 'cal' },
    ],
  },
];

export type Product = { id: string; name: string; category: string; aspect: number; tag: [number, number, number, number] };

// tag: the Checko label's box inside each photo (x, y, w, h as fractions of the photo's width and height),
// measured tight to the printed label's edge: the phone frames it, and the HTML label is laid exactly over it
// v2b: real product photography, each wearing the Checko label
export const products: Product[] = [
  { id: 'ind2/fmcg', name: 'Whole wheat atta', category: 'Staples', aspect: 0.7933, tag: [0.78, 0.80, 0.14, 0.0845] as [number, number, number, number] },
  { id: 'ind2/pharma', name: 'Pain relief tablets', category: 'Pharma', aspect: 1.31, tag: [0.698, 0.129, 0.162, 0.217] as [number, number, number, number] },
  { id: 'ind2/lub', name: 'Engine oil 10W-40', category: 'Lubricants', aspect: 0.6667, tag: [0.437, 0.261, 0.312, 0.193] as [number, number, number, number] },
  { id: 'ind2/apparel', name: 'Cotton polo', category: 'Apparel', aspect: 1.495, tag: [0.442, 0.576, 0.176, 0.227] as [number, number, number, number] },
];

export const solutions = [
  {
    key: 'auth', name: 'Checko Authenticate', q: 'Is it real?',
    head: 'Your customers know it’s real, instantly.',
    body: 'A tactile 3D label, checked by AI that tells real depth from a flat copy. Any smartphone can scan it.',
    chips: ['Tactile 3D label', 'AI verification', 'Any smartphone'],
  },
  {
    key: 'engage', name: 'Checko Engage', q: 'Who bought it?',
    head: 'Speak to every customer after the scan.',
    body: 'The scan that proves it’s genuine opens a direct line to the buyer: warranty, demos and offers.',
    chips: ['Warranty registration', 'Demos and AR', 'Offers and cross-sell'],
  },
  {
    key: 'trace', name: 'Checko Trace', q: 'Where has it been?',
    head: 'Follow every product from line to shelf.',
    body: 'Link each unit to its carton and pallet, and follow it from factory to shop. Catch diversion early.',
    chips: ['Unit-to-pallet linking', 'Handheld scanning', 'Chain of custody'],
  },
  {
    key: 'insights', name: 'Checko Insights', q: 'What is the market telling you?',
    head: 'Turn every scan into market intelligence.',
    body: 'See where fakes appear and where genuine demand grows, region by region, with alerts when something looks wrong.',
    chips: ['Scans by region', 'Suspect-scan alerts', 'Scheduled reports'],
  },
] as const;

// Use-case keys and their display names. `UseCase` is derived from the keys so industries can only reference these.
export const useCases = {
  auth: 'Authentication', trace: 'Track and trace', geo: 'Geo-fencing', loyalty: 'Secure loyalty', warranty: 'Warranty registration', engage: 'Customer engagement',
} as const;
export type UseCase = keyof typeof useCases;

// each industry has a product photo wearing the real Checko label (public/assets/ind2/<img>.webp)
export const industries: { img: string; name: string; who: string; risk: string; fit: string; uses: UseCase[] }[] = [
  { img: 'fmcg', name: 'FMCG', who: 'Everyday shoppers', risk: 'High-volume fakes slip onto shop shelves.', fit: 'Scan-to-verify with loyalty rewards that bring shoppers back to the real brand.', uses: ['auth', 'trace', 'geo', 'loyalty', 'engage'] },
  { img: 'pharma', name: 'Pharma', who: 'Patients', risk: 'Fake medicines harm patients.', fit: 'Unit-level authentication and traceability, checkable at the pharmacy counter.', uses: ['auth', 'trace', 'geo', 'engage'] },
  { img: 'apparel', name: 'Apparel & textile', who: 'Shoppers', risk: 'Fake brand tags pass for the real thing.', fit: 'Woven-in or swing-tag labels that shoppers can check in seconds.', uses: ['auth', 'engage'] },
  { img: 'auto', name: 'Automotive', who: 'Drivers and workshops', risk: 'Fake spare parts fail when it matters most.', fit: 'A scan on every part box tells mechanics and drivers it is genuine.', uses: ['auth', 'trace', 'warranty', 'engage'] },
  { img: 'lub', name: 'Lubricants', who: 'Workshops and drivers', risk: 'Refilled and fake oil damages engines.', fit: 'Seal-level authentication that proves the oil inside is original.', uses: ['auth', 'trace', 'geo', 'loyalty'] },
  { img: 'agro', name: 'Agriculture', who: 'Farmers', risk: 'Fake seeds and agro-inputs ruin a season.', fit: 'Farmers verify seeds and inputs on the spot, before they sow.', uses: ['auth', 'trace', 'geo', 'engage'] },
  { img: 'sports', name: 'Sports & fitness', who: 'Athletes and gym-goers', risk: 'Knock-off gear looks right and performs wrong.', fit: 'Verify gear and earn rewards for buying from genuine sellers.', uses: ['auth', 'loyalty', 'warranty', 'engage'] },
  { img: 'nutra', name: 'Nutraceuticals & supplements', who: 'Health-conscious buyers', risk: 'Fake supplements put buyers at risk.', fit: 'Tub-level authentication that buyers can check before they trust it.', uses: ['auth', 'trace', 'loyalty', 'engage'] },
  { img: 'elec', name: 'Electricals & electronics', who: 'Households and electricians', risk: 'Fake cables and switches are a fire risk.', fit: 'Authenticate every coil and unit, and register warranties in one scan.', uses: ['auth', 'trace', 'warranty', 'engage'] },
  { img: 'build', name: 'Building materials & construction', who: 'Builders and homeowners', risk: 'Substandard material passes as branded.', fit: 'Bag-level authentication from the factory to the site.', uses: ['auth', 'trace', 'geo', 'warranty'] },
  { img: 'publish', name: 'Publishing', who: 'Readers and institutions', risk: 'Pirated copies undercut authors and publishers.', fit: 'Verify genuine copies and connect readers to the real edition.', uses: ['auth', 'trace', 'engage'] },
  // { img: 'docs', name: 'Documents & certificates', who: 'Institutions and verifiers', risk: 'Forged certificates are easy to produce.', fit: 'Anyone can verify a certificate is genuine with one scan.', uses: ['auth', 'trace', 'engage'] },
  { img: 'ecom', name: 'E-commerce', who: 'Online shoppers', risk: 'Fakes ship from marketplaces under real names.', fit: 'Parcel-level verification that shoppers check on delivery.', uses: ['auth', 'trace', 'geo', 'engage'] },
  { img: 'home', name: 'Homeware', who: 'Home buyers', risk: 'Imitations copy premium homeware.', fit: 'Scan to verify the product and register its warranty.', uses: ['auth', 'warranty', 'loyalty', 'engage'] },
  // { img: 'others', name: 'Others', who: 'Customers', risk: 'Counterfeits turn up in every category.', fit: 'Checko labels fit almost any pack. Tell us what you make.', uses: ['auth', 'trace', 'geo', 'loyalty', 'warranty', 'engage'] },
];

// Figures retained from the supplied concept. Confirm with the Checko team before launch.
export const proof = [
  { value: '400M+', label: 'products protected' },
  { value: 'IIT Kanpur', label: 'where Checko was born', prefix: true },
  { value: '10+', label: 'industries' },
];
