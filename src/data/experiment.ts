/**
 * Callback rates from Pager's (2003) Milwaukee audit study: matched testers
 * applying in person to entry-level jobs, varying only race and a criminal record.
 */
export type Profile = {
  id: 'wn' | 'wr' | 'bn' | 'br';
  race: 'White' | 'Black';
  record: boolean;
  /** Callback rate, percent. */
  rate: number;
};

export const profiles: Profile[] = [
  { id: 'wn', race: 'White', record: false, rate: 34 },
  { id: 'wr', race: 'White', record: true, rate: 17 },
  { id: 'bn', race: 'Black', record: false, rate: 14 },
  { id: 'br', race: 'Black', record: true, rate: 5 },
];

export const profileLabel = (p: Profile) => `${p.race} applicant, ${p.record ? 'felony record' : 'no record'}`;

export const APPLICATIONS = 20;

/** Expected callbacks out of APPLICATIONS at this profile's real rate. */
export const expectedCallbacks = (p: Profile) => Math.round((p.rate / 100) * APPLICATIONS);

export const jobs = [
  { title: 'Warehouse associate', employer: 'Lakeshore Distribution' },
  { title: 'Line cook', employer: 'Third Ward Grill' },
  { title: 'Delivery driver', employer: 'Cream City Courier' },
  { title: 'Cashier', employer: 'Northside Market' },
  { title: 'Production worker', employer: 'Menomonee Valley Plastics' },
  { title: 'Server', employer: 'The Brass Rail Diner' },
  { title: 'Customer service rep', employer: 'Great Lakes Insurance Group' },
  { title: 'Stock clerk', employer: 'Hometown Hardware' },
  { title: 'Dishwasher', employer: 'Riverwalk Bistro' },
  { title: 'Retail sales associate', employer: 'Bay View Outfitters' },
  { title: 'Janitorial staff', employer: 'BrightClean Services' },
  { title: 'Assembly line worker', employer: 'Badger Components' },
  { title: 'Shipping clerk', employer: 'Port Supply Co.' },
  { title: 'Restaurant host', employer: 'Lakefront Steakhouse' },
  { title: 'Mover', employer: 'Two Rivers Moving' },
  { title: 'Landscaping crew', employer: 'Greenway Grounds' },
  { title: 'Packer', employer: 'Midwest Fulfillment' },
  { title: 'Front desk clerk', employer: 'Harbor Inn & Suites' },
  { title: 'Kitchen prep', employer: 'Fresh Start Catering' },
  { title: 'Parts counter clerk', employer: 'Southside Auto Supply' },
] as const;

/**
 * Which of the 20 applications get a callback: exactly the expected count,
 * at random positions, so every run reflects the study's real rate rather than
 * luck of the draw.
 */
export function drawOutcomes(p: Profile): boolean[] {
  const hits = expectedCallbacks(p);
  const outcomes = Array.from({ length: APPLICATIONS }, (_, i) => i < hits);
  for (let i = outcomes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [outcomes[i], outcomes[j]] = [outcomes[j], outcomes[i]];
  }
  return outcomes;
}
