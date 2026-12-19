/* Copy: the "PAGE 06 · INDUSTRIES / USE CASES" sheet, using the accepted wording. Photos come from public/assets/ind2, logos from public/assets/logos. */
export const USES = {
  auth: { name: 'Authentication', d: 'Customers, retailers and field teams scan a pack and see at once whether it is genuine.' },
  trace: { name: 'Track and trace', d: 'Follow units, cartons and pallets from the factory to the shelf, and spot leaks early.' },
  geo: { name: 'Geo-fencing', d: 'Territory checks show when a pack turns up somewhere it was never meant to be sold.' },
  loyalty: { name: 'Secure loyalty', d: 'Reward genuine retailers, mechanics and farmers. Only genuine packs earn points.' },
  warranty: { name: 'Warranty registration', d: 'Customers register a warranty digitally with the same scan that proves it is real.' },
  tamper: { name: 'Tamper evidence', d: 'Seals, tapes and cartons that show at once if they have been opened.' },
} as const;
export type UseKey = keyof typeof USES;

export type Industry = { id: string; name: string; icon: string; img?: string; risk: string; fit: string; by: string[]; uses: UseKey[] };
export const INDUSTRIES: Industry[] = [
  { id: 'lubricants', name: 'Lubricants & oils', icon: 'drop', img: 'lub', risk: 'Fake oil damages engines.', fit: 'Authenticate caps and packs, trace stock, reward genuine retailers.', by: ['Shell', 'IndianOil', 'HPCL'], uses: ['auth', 'trace', 'loyalty'] },
  { id: 'agro', name: 'Agrochemicals & seeds', icon: 'leaf', img: 'agro', risk: 'Fake inputs destroy crops and farmer incomes.', fit: 'Local-language scans, territory checks, farmer loyalty.', by: ['Chambal', 'Corteva', 'Tata Agrico'], uses: ['auth', 'geo', 'loyalty'] },
  { id: 'automotive', name: 'Automotive parts', icon: 'gear', img: 'auto', risk: 'Counterfeit spares put drivers at risk.', fit: 'Verification for mechanics and fleets, with traceability.', by: ['Daimler', 'Ashok Leyland', 'Uno Minda'], uses: ['auth', 'trace'] },
  { id: 'electricals', name: 'Electricals', icon: 'bolt', img: 'elec', risk: 'Fake wires and switches cause fires.', fit: 'Authentication plus digital warranty.', by: ['Havells', 'Tata Wiron'], uses: ['auth', 'warranty'] },
  { id: 'pharma', name: 'Pharma & healthcare', icon: 'pill', img: 'pharma', risk: 'Fake medicines harm patients.', fit: 'Unit-level authentication and traceability.', by: [], uses: ['auth', 'trace'] },
  { id: 'excise', name: 'Excise & government', icon: 'stamp', risk: 'Duplicate liquor and tax-stamp fraud.', fit: 'Secure excise labels and field checks.', by: ['Delhi Excise'], uses: ['auth', 'tamper'] },
  { id: 'fmcg', name: 'FMCG & consumer goods', icon: 'box', img: 'fmcg', risk: 'High-volume fakes at retail.', fit: 'Scan-to-verify with loyalty, tamper-evident cartons.', by: [], uses: ['auth', 'loyalty', 'tamper'] },
  { id: 'apparel', name: 'Apparel & textiles', icon: 'tag', img: 'apparel', risk: 'Fake brand tags.', fit: 'Woven-in or swing-tag authentication.', by: ['Raymond', 'Coats'], uses: ['auth'] },
  { id: 'documents', name: 'Documents & certificates', icon: 'doc', risk: 'Forged papers.', fit: 'Tamper-proof seals for official documents.', by: ['NCERT'], uses: ['tamper'] },
  { id: 'ecommerce', name: 'E-commerce', icon: 'parcel', img: 'ecom', risk: 'Tampered deliveries.', fit: 'Tamper-evident tape and labels.', by: ['Amazon', 'Flipkart'], uses: ['tamper'] },
];

export const LOGOS: Record<string, string> = {
  IndianOil: 'indianoil.png', HPCL: 'hpcl.png', Chambal: 'chambal.png', Daimler: 'daimler.png', 'Ashok Leyland': 'ashok-leyland.webp',
  Havells: 'havells.png', Coats: 'coats.png', NCERT: 'ncert.png', Amazon: 'amazon.png',
};
