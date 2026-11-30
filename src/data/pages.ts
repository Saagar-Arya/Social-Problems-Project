/** Tab order for the nav bar and the "next page" links at the bottom of each page. */
export const pages = [
  { path: '/', label: 'The Experiment', blurb: 'Apply for 20 jobs as one of four matched applicants.' },
  { path: '/problem', label: 'The Problem', blurb: 'What hiring discrimination is and how researchers measure it.' },
  { path: '/ban-the-box', label: 'Ban the Box', blurb: 'A timeline of the campaign against the criminal record checkbox.' },
  { path: '/ripple-effect', label: 'The Ripple Effect', blurb: 'How hiring discrimination connects to poverty and incarceration.' },
  { path: '/what-works', label: 'What Works', blurb: 'Common myths and what the research supports.' },
  { path: '/sources', label: 'Sources', blurb: 'Every source cited on this site.' },
] as const;
