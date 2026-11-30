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

## Site outline (one long scrolling page, sticky section nav)

1. **Hook: "Who gets the call?"** Two résumés side by side: a white applicant with a felony conviction and a Black applicant with no record. The visitor guesses who gets more callbacks, then sees the answer: about the same (17% vs 14%). *(Pager 2003)*
2. **What is hiring discrimination?** Definition in plain terms. How an **audit study** works, shown as a small diagram: matched applicants with one trait changed. Why this method is convincing evidence.
3. **How big is it?** Stat cards:
   - Pager's four callback rates: 34 / 17 / 14 / 5%.
   - 83,000+ fake applications to 108 of the largest U.S. employers. Black-sounding names got fewer contacts, and the gap was concentrated in a subset of firms. *(Kline, Rose & Walters 2022)*
   - No decline in hiring discrimination over decades of field experiments. *(Quillian & Lee 2023)*
   - About 27% of Black men vs 5% of white men born in the late 1970s had been to prison by 34. *(Western & Pettit 2010)*
4. **Interactive: Callback simulator.** Pick an applicant profile and click "Send 100 applications". Callbacks animate in at the Pager rates, and the page counts how many applications it takes to get 10 callbacks for each profile.
5. **The fight over the box (claimsmaking).** All of Us or None (2004) names the problem "Ban the Box". Sandra Johnson's story *(Romney 2017)*. The laws spread *(Avery & Lu 2021)*. Then the twist: hiding records widened the racial gap *(Agan & Starr 2018)*, and Seattle's law barely helped *(Rose 2021)*.
6. **How the story got told (media).** A timeline of the reframing: racial justice → research findings → business case (SHRM/Koch, NPR 2022 labor shortage). Show one study covered two ways *(Mother Jones vs. JD Supra, 2016)*. The SHRM survey shows a gap between what managers say and what they do.
7. **The ripple effect (connected problems).** A clickable chain: fewer callbacks → longer job search → lower wages (−8% after 6 months unemployed at 22, *Mroz & Savage 2006*) → poverty *(Desmond 2023)* → incarceration risk → record → fewer callbacks. Family and neighborhood effects *(Western & Pettit 2010; Sampson & Loeffler 2010)*.
8. **Myth vs. fact.** "People with records are worse workers." Not according to 1.3M enlistees *(Lundquist et al. 2018)*. "Employers just won't hire them." Willingness rises from 39% to 50%+ with insurance or a performance review *(Cullen, Dobbie & Hoffman 2023)*.
9. **What actually works / what you can do.** Target the employer's decision rather than the applicant's disclosure: NYC's testing program *(NYC Council 2015)*, structured interviews, risk-reduction tools *(Cullen et al. 2023)*, and upstream investment *(Western & Pettit 2010)*. Reader actions: know your local fair-chance law, push your future employer's hiring practices, support reentry orgs.
10. **Sources.** Full ASA-style reference list with links. Peer-reviewed research articles are tagged.

## Sources (20 total; requirement: ≥10, with ≥2 peer-reviewed research articles from the past 5 years)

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

### To verify before using
- A current "how many Americans have a criminal record" figure for the relevance section. NELP is the usual source, but check the date and number.
- Whether Doleac & Hansen (2020, *J. Labor Econ.*) should be cited directly instead of through Crotty 2016.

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
