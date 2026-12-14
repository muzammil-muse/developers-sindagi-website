# SP Developers — Sindagi

Eye-catching, mobile-responsive bilingual website (English / ಕನ್ನಡ) for
SP Developers, a real estate builders & construction company in Sindagi,
Karnataka — residential plot layouts Shiv Nagar and Saubhagya Nagar with
easy 24-month instalment schemes. Tagline: "Your Dreams, Our Mission".

Built with **React + Vite + React Router**. Every menu tab is its own route:

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | Why SP Developers |
| `/projects` | Projects |
| `/instalment` | Instalment Scheme |
| `/reviews` | Reviews |
| `/contact` | Contact |

Language toggle (EN / ಕನ್ನಡ) in the header switches the whole site and is
remembered; `#kn` opens it in Kannada. All copy lives in
`src/i18n/translations.js`. Mobile view uses a slide-in sidebar drawer.

> Prices/schemes shown are as per the layout posters (Feb 2024) — the site
> carries a disclaimer to call and confirm current price/availability.

## Run locally

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build
```

Deploy on Vercel (framework preset: Vite). `vercel.json` rewrites all
routes to `index.html` so React Router deep links work.
