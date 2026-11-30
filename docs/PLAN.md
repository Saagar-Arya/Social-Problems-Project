# Project Plan: Hiring Discrimination & Criminal Records Website

SOCIOL 210 final project. **Due Friday, Dec. 4 by noon** (submit on Canvas: the live link plus a PDF/screenshot backup).

## Concept

**Working title:** *Checked Out*, after the box on job applications and the people it removes from the job market.

**Audience:** college students and recent grads who are applying for jobs now and assume hiring is based on merit. That gives the "why should I care" hook (rubric item 2, 15 pts): they're in the same hiring system right now.

**Core idea:** the visitor experiences an audit study for themselves *before* reading about one. They guess the result, run a simulated job search, and only then get the explanation. The surprising result (Pager 2003) does the persuading, and the rest of the site explains why it happens and what follows from it.

## Rubric → site mapping

| Rubric item | Pts | Where the site earns it |
| --- | --- | --- |
| Clear, thorough understanding | 70 | Sections 2–6: definition, how audit studies work, scope, claimsmaking history, media framing, links to poverty & incarceration, policy evidence |
| Relevance / importance to audience | 15 | Hook (Section 1), scale numbers, Section 7 "Why this is your problem too" |
| Accessible language | 5 | Plain-language copy, no jargon without a pop-up definition, short paragraphs, mobile-friendly |
| Effort & execution | 5 | Polished interactive site, deployed live, full citations |
| Creativity | 5 | "Guess the callback" quiz, callback simulator, ripple-effect timeline |

## Site structure (tabs)

| Tab | Route | What's on it |
| --- | --- | --- |
| **The Experiment** (home) | `/` | Visitor is randomly assigned one of Pager's four applicants (race × record), applies to 20 Milwaukee jobs, and gets callbacks at the real rate. Then the reveal of all four, three takeaways, "this was a real study", "isn't this old?" (Kline 2022, Quillian & Lee 2023), and why it matters to students. |
| **The Problem** | `/problem` | Definition, the two linked forms (race and record), how audit and correspondence studies work (diagram), stat grid, 3 mini-quizzes, and why it happens (implicit bias, statistical discrimination). |
| **Ban the Box** | `/ban-the-box` | Claimsmaking recipe (name / face / numbers), filterable timeline 1998–2023 tagged by framing (Justice / Evidence / Business / Law), same study with two headlines, ownership shift and say-vs-do, 2 mini-quizzes. |
| **The Ripple Effect** | `/ripple-effect` | Clickable cycle wheel: callbacks → time out of work → bad jobs → poverty → prison → record → callbacks. Families and neighborhoods, 2 mini-quizzes, "where does it start?" |
| **What Works** | `/what-works` | 6 myth/fact flip cards, why Ban the Box wasn't enough, 4 evidence-based fixes, a policy quiz, and what you can do. |
| **Sources** | `/sources` | Every reference in ASA format, tagged peer-reviewed / 2021+. In-text citations site-wide link here and highlight the entry. |

## Sources (22 total; requirement: ≥10, with ≥2 peer-reviewed research articles from the past 5 years)

### New: peer-reviewed research articles, 2021+ (verified)
- Cullen, Zoë, Will Dobbie, and Mitchell Hoffman. 2023. "Increasing the Demand for Workers with a Criminal Record." *Quarterly Journal of Economics* 138(1):103–50. doi:10.1093/qje/qjac029. Field experiment on a staffing platform.
- Kline, Patrick, Evan K. Rose, and Christopher R. Walters. 2022. "Systemic Discrimination Among Large U.S. Employers." *Quarterly Journal of Economics* 137(4):1963–2036. 83k-application correspondence study.
- Quillian, Lincoln, and John J. Lee. 2023. "Trends in Racial and Ethnic Discrimination in Hiring in Six Western Countries." *PNAS* 120(6):e2212875120. Meta-analysis of 90 field experiments.
- Rose, Evan K. 2021. "Does Banning the Box Help Ex-Offenders Get Jobs? Evaluating the Effects of a Prominent Example." *Journal of Labor Economics* 39(1):79–113. doi:10.1086/708063. Seattle BTB evaluation, null effect.

### From reflection papers
- Agan & Starr 2018 (QJE). *Note: Paper 2 cites this as 2017. It was online in 2017 and the print issue is 2018. Use 2018 consistently.*
- Avery & Lu 2021 (NELP)
- Best 2017 (textbook)
- Crotty 2016 (JD Supra)
- Desmond 2023 (*Poverty, by America*)
- Herring 2022 (NPR)
- Legal Services for Prisoners with Children n.d. (All of Us or None)
- Lundquist, Pager & Strader 2018 (*Social Forces*)
- Mroz & Savage 2006 (*J. Human Resources*)
- New York City Council 2015 (Local Law 33)
- Pager 2003 (*AJS*)
- Patterson 2016 (Mother Jones)
- Romney 2017 (CalMatters)
- Sampson & Loeffler 2010 (*Daedalus*)
- SHRM & Charles Koch Institute 2018
- Western & Pettit 2010 (*Daedalus*)

### Added while building
- Shannon, Sarah K. S., et al. 2017. "The Growth, Scope, and Spatial Distribution of People with Felony Records in the United States, 1948–2010." *Demography* 54(5):1795–1818. About 8% of adults, and about a third of Black men, had felony records in 2010.
- PolitiFact. 2017. "Yes, One in Three U.S. Adults Have a Criminal Record." Roughly 70M+ records when arrests are counted.

### Corrections
- Agan & Starr's racial gap goes from 7% to **45%**, not 43%.

## Build & deploy

- Stack matches the portfolio site: React 19 + TypeScript + Chakra UI v3 + Vite, deployed to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`.
- Needs a GitHub repo (public, so Pages works on a free account) and Pages set to "GitHub Actions" in the repo settings.
- Live URL will be `https://saagar-arya.github.io/<repo-name>/`. Submit that link on Canvas, plus a PDF export as a backup in case the grader can't load it.

## Timeline (today is Mon Nov 30)

| Day | Goal |
| --- | --- |
| Mon 11/30 | Lock outline and copy tone; build page shell, nav, hook quiz |
| Tue 12/1 | Sections 2–4 (definition, stats, simulator) |
| Wed 12/2 | Sections 5–8 (claimsmaking, media, ripple chain, myths) |
| Thu 12/3 | Section 9, sources, mobile pass, deploy, proofread |
| Fri 12/4 | Final check, submit before noon |
