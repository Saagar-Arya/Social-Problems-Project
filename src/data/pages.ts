/** Tab order for the nav bar and the "next page" links at the bottom of each page. */
export const pages = [
  { path: '/', label: 'The Experiment', blurb: 'Apply for 20 jobs as one of four matched applicants.' },
  { path: '/problem', label: 'The Problem', blurb: 'What hiring discrimination is, how researchers catch it, and how big it is.' },
  { path: '/ban-the-box', label: 'Ban the Box', blurb: 'A timeline of the fight over the checkbox, and how the story kept changing.' },
  { path: '/ripple-effect', label: 'The Ripple Effect', blurb: 'How a missed callback feeds poverty and incarceration, and back again.' },
  { path: '/what-works', label: 'What Works', blurb: 'Myths, evidence, and what you can do about it.' },
  { path: '/sources', label: 'Sources', blurb: 'Every study, article, and law this site draws on.' },
] as const;
