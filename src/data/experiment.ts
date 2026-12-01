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

export const APPLICATIONS = 20;

/** Expected callbacks out of APPLICATIONS at this profile's real rate. */
export const expectedCallbacks = (p: Profile) => Math.round((p.rate / 100) * APPLICATIONS);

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
