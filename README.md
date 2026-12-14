# Clayton Pressure & Soft Washing

Multi-page, mobile-responsive React + Vite + Tailwind CSS website built for **Clayton Pressure Washing (Clayton Pressure & Soft Washing)** in **Clayton, NC**.

## Key Features

- **Instant House Washing Estimate Calculator (`/quote` & Home)** — Live pricing based on square footage (`800–6,000 sq ft`), story height, siding material, buildup level, and bundle add-ons (concrete driveways, pool patios, decks/fences, gutters).
- **Interactive Before-and-After Slider (`/results` & Home)** — Pointer/touch/keyboard comparison slider across **Vinyl Siding**, **Concrete Driveways**, and **Pool Patios**.
- **Commercial Building Soft Washing (`/commercial`)** — Dedicated capabilities for Clayton retail storefronts, HOAs, restaurants, and medical/office buildings.
- **Online Appointment Scheduler (`/book`)** — Date and arrival-window selector that carries over the user's instant square-footage quote into booking confirmation.
- **100% Satisfaction Guarantee Badge & Custom Brand Logo** — Custom SVG emblem (`BrandLogo` + `public/favicon.svg`) and trust seals across every conversion point.

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
```

## GitHub & Vercel Deployment

1. Create a GitHub repository (for example, `Clayton-Pressure-Washing`) and push this project:
   ```bash
   git remote add origin https://github.com/<your-username>/Clayton-Pressure-Washing.git
   git branch -M main
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new) (or run `npx vercel --prod` after signing in).
3. `vercel.json` is preconfigured for Vite SPA routing (`dist` output directory and fallback rewrite to `/index.html`).
