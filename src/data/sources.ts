/**
 * Every source the site cites, in ASA style. Pages cite by key through <Cite>,
 * which links to the matching entry on the Sources page, so each claim stays
 * traceable to one reference.
 */
export type Source = {
  /** In-text form, e.g. "Pager 2003". */
  short: string;
  /** Full ASA reference, rendered as plain text. */
  full: string;
  url?: string;
  /** Peer-reviewed article that tests hypotheses with data. */
  research?: boolean;
  kind: 'Research article' | 'Book' | 'News & media' | 'Policy & advocacy' | 'Law' | 'Fact-check';
};

export const sources = {
  agan2018: {
    short: 'Agan and Starr 2018',
    full: 'Agan, Amanda, and Sonja Starr. 2018. "Ban the Box, Criminal Records, and Racial Discrimination: A Field Experiment." Quarterly Journal of Economics 133(1):191–235.',
    url: 'https://doi.org/10.1093/qje/qjx028',
    research: true,
    kind: 'Research article',
  },
  avery2021: {
    short: 'Avery and Lu 2021',
    full: 'Avery, Beth, and Han Lu. 2021. "Ban the Box: U.S. Cities, Counties, and States Adopt Fair Hiring Policies." National Employment Law Project.',
    url: 'https://www.nelp.org/insights-research/ban-the-box-fair-chance-hiring-state-and-local-guide/',
    kind: 'Policy & advocacy',
  },
  best2017: {
    short: 'Best 2017',
    full: 'Best, Joel. 2017. Social Problems. 3rd ed. New York: W. W. Norton & Company.',
    kind: 'Book',
  },
  crotty2016: {
    short: 'Crotty 2016',
    full: 'Crotty, Cara Yates. 2016. "Will \'Ban the Box\' Backfire?" JD Supra, September 14.',
    url: 'https://www.jdsupra.com/legalnews/will-ban-the-box-backfire-91826/',
    kind: 'News & media',
  },
  cullen2023: {
    short: 'Cullen, Dobbie, and Hoffman 2023',
    full: 'Cullen, Zoë, Will Dobbie, and Mitchell Hoffman. 2023. "Increasing the Demand for Workers with a Criminal Record." Quarterly Journal of Economics 138(1):103–50.',
    url: 'https://doi.org/10.1093/qje/qjac029',
    research: true,
    kind: 'Research article',
  },
  desmond2023: {
    short: 'Desmond 2023',
    full: 'Desmond, Matthew. 2023. Poverty, by America. New York: Crown.',
    kind: 'Book',
  },
  herring2022: {
    short: 'Herring 2022',
    full: 'Herring, An-Li. 2022. "Employers Are Opening Opportunities to Formerly Incarcerated People to Fill Vacancies." NPR, May 8.',
    url: 'https://www.npr.org/transcripts/1097458591',
    kind: 'News & media',
  },
  kline2022: {
    short: 'Kline, Rose, and Walters 2022',
    full: 'Kline, Patrick, Evan K. Rose, and Christopher R. Walters. 2022. "Systemic Discrimination Among Large U.S. Employers." Quarterly Journal of Economics 137(4):1963–2036.',
    url: 'https://doi.org/10.1093/qje/qjac024',
    research: true,
    kind: 'Research article',
  },
  lspc: {
    short: 'Legal Services for Prisoners with Children n.d.',
    full: 'Legal Services for Prisoners with Children. n.d. "Ban the Box." All of Us or None campaign page.',
    url: 'https://prisonerswithchildren.org/ban-the-box/',
    kind: 'Policy & advocacy',
  },
  lundquist2018: {
    short: 'Lundquist, Pager, and Strader 2018',
    full: 'Lundquist, Jennifer Hickes, Devah Pager, and Eiko Strader. 2018. "Does a Criminal Past Predict Worker Performance? Evidence from One of America\'s Largest Employers." Social Forces 96(3):1039–68.',
    url: 'https://doi.org/10.1093/sf/sox092',
    research: true,
    kind: 'Research article',
  },
  mroz2006: {
    short: 'Mroz and Savage 2006',
    full: 'Mroz, Thomas A., and Timothy H. Savage. 2006. "The Long-Term Effects of Youth Unemployment." Journal of Human Resources 41(2):259–93.',
    url: 'https://www.jstor.org/stable/40057276',
    research: true,
    kind: 'Research article',
  },
  nyc2015: {
    short: 'New York City Council 2015',
    full: 'New York City Council. 2015. "A Local Law in Relation to Establishing an Employment Discrimination Testing Program." Local Law 33 of 2015.',
    url: 'https://intro.nyc/local-laws/2015-33',
    kind: 'Law',
  },
  pager2003: {
    short: 'Pager 2003',
    full: 'Pager, Devah. 2003. "The Mark of a Criminal Record." American Journal of Sociology 108(5):937–75.',
    url: 'https://doi.org/10.1086/374403',
    research: true,
    kind: 'Research article',
  },
  patterson2016: {
    short: 'Patterson 2016',
    full: 'Patterson, Brandon E. 2016. "\'Ban the Box\' Helps Ex-Cons Find Work, but May Hurt Prospects for Law-Abiding Blacks." Mother Jones, June 17.',
    url: 'https://www.motherjones.com/politics/2016/06/ban-box-study-black-jobs-criminal-history-applications/',
    kind: 'News & media',
  },
  politifact2017: {
    short: 'PolitiFact 2017',
    full: 'PolitiFact. 2017. "Yes, One in Three U.S. Adults Have a Criminal Record." PolitiFact New York, August 18.',
    url: 'https://www.politifact.com/factchecks/2017/aug/18/andrew-cuomo/yes-one-three-us-adults-have-criminal-record/',
    kind: 'Fact-check',
  },
  quillian2023: {
    short: 'Quillian and Lee 2023',
    full: 'Quillian, Lincoln, and John J. Lee. 2023. "Trends in Racial and Ethnic Discrimination in Hiring in Six Western Countries." Proceedings of the National Academy of Sciences 120(6):e2212875120.',
    url: 'https://doi.org/10.1073/pnas.2212875120',
    research: true,
    kind: 'Research article',
  },
  romney2017: {
    short: 'Romney 2017',
    full: 'Romney, Lee. 2017. "Ex-Inmates Win New Law Requiring California Employers to \'Ban the Box.\'" CalMatters, October 14.',
    url: 'https://calmatters.org/justice/2017/10/ex-inmates-behind-push-expand-ban-box-california-employers/',
    kind: 'News & media',
  },
  rose2021: {
    short: 'Rose 2021',
    full: 'Rose, Evan K. 2021. "Does Banning the Box Help Ex-Offenders Get Jobs? Evaluating the Effects of a Prominent Example." Journal of Labor Economics 39(1):79–113.',
    url: 'https://doi.org/10.1086/708063',
    research: true,
    kind: 'Research article',
  },
  sampson2010: {
    short: 'Sampson and Loeffler 2010',
    full: 'Sampson, Robert J., and Charles Loeffler. 2010. "Punishment\'s Place: The Local Concentration of Mass Incarceration." Daedalus 139(3):20–31.',
    url: 'https://doi.org/10.1162/DAED_a_00020',
    kind: 'Research article',
  },
  shannon2017: {
    short: 'Shannon et al. 2017',
    full: 'Shannon, Sarah K. S., Christopher Uggen, Jason Schnittker, Melissa Thompson, Sara Wakefield, and Michael Massoglia. 2017. "The Growth, Scope, and Spatial Distribution of People with Felony Records in the United States, 1948–2010." Demography 54(5):1795–1818.',
    url: 'https://doi.org/10.1007/s13524-017-0611-1',
    research: true,
    kind: 'Research article',
  },
  shrm2018: {
    short: 'SHRM and Charles Koch Institute 2018',
    full: 'Society for Human Resource Management and Charles Koch Institute. 2018. "Workers with Criminal Records." Issue brief, May 17.',
    url: 'https://a-us.storyblok.com/f/1014904/138278b930/shrm-cki-20workers-20with-20criminal-20records-20issue-20brief-202018-05-17.pdf',
    kind: 'Policy & advocacy',
  },
  western2010: {
    short: 'Western and Pettit 2010',
    full: 'Western, Bruce, and Becky Pettit. 2010. "Incarceration and Social Inequality." Daedalus 139(3):8–19.',
    url: 'https://www.jstor.org/stable/20749838',
    kind: 'Research article',
  },
} satisfies Record<string, Source>;

export type SourceKey = keyof typeof sources;
