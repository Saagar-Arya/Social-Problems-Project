# Checked Out: Hiring Discrimination & Criminal Records

SOCIOL 210 (Contemporary Social Problems) final project: an interactive website that
teaches a general audience about hiring discrimination against Black job seekers and
people with criminal records.

Built with React 19, TypeScript, Chakra UI v3, and Vite. Deployed to GitHub Pages
automatically on every push to `main` via `.github/workflows/deploy.yml`.

## Getting started

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

| Script            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Vite dev server with hot reload               |
| `npm run build`   | Typecheck (`tsc -b`) then build to `dist/`    |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | ESLint over the whole project                 |

## Layout

```
docs/PLAN.md          project plan, rubric mapping, outline, sources
src/
  App.tsx             routes
  main.tsx            entry: HashRouter + ChakraProvider
  theme.ts            Chakra system (fonts, global CSS)
  index.css           page background, base typography
  pages/              one file per route
  components/         shared UI
  data/               copy, stats, and citations
```
