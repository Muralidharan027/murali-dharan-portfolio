# Murali Dharan — Bento Portfolio

A React, TypeScript, and Vite portfolio for Murali Dharan, with illustrated work samples, case studies, an About page, a journal, and a contact form.

## Run locally

Use Node.js 20 or newer.

```sh
npm install
npm run dev
```

`npm run typecheck` checks the TypeScript source. `npm run build` generates a static production build in `dist/`. Use `npm run preview` to serve it locally.

## Customize

- Edit contact links and case studies in `src/content.ts`.
- The homepage illustration and the About page portrait are in `src/assets/`.
- Replace the draft page copy in `src/components/PortfolioPage.tsx`. Each page has a direct URL and its own generated HTML entry.
- Edit the interface and homepage copy in `src/locales.ts`. The footer contains the language selector.
- Homepage styles are in `src/styles/landing.css` and `src/styles/work-showcase.css`. Detail page and spotlight styles are in `src/styles/portfolio.css`.
