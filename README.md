# Urban Flame Kitchen

A premium one-page restaurant menu website built with Next.js, Tailwind CSS, and Framer Motion. Designed as a portfolio piece for restaurant and café client demos.

## Features

- Full-screen hero with animated CTAs
- About section with chef highlight and brand pillars
- Animated menu with category filters (Starters, Mains, Burgers, Desserts, Drinks)
- Featured signature dishes with Chef's Special badges
- Reservation form with client-side validation
- Testimonials, gallery with lightbox, and contact section
- Sticky blur navbar, loading screen, scroll reveal animations
- Fully responsive, SEO-optimized

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com](https://vercel.com)
3. Deploy — no extra configuration required

## Deploy to GitHub Pages

1. Set your repository name in `next.config.ts` (`GITHUB_REPO` env var, default: `menu`)
2. Install cross-env: `npm install -D cross-env`
3. Build: `npm run build:gh-pages`
4. Deploy the `out/` folder to GitHub Pages (e.g. via GitHub Actions or `gh-pages` branch)

For a project site at `https://username.github.io/menu/`, the static export uses the correct `basePath`.

## Project Structure

```
src/
├── app/              # Layout, page, global styles
├── components/
│   ├── layout/       # Navbar, Footer, LoadingScreen, MobileMenu
│   ├── sections/     # Hero, About, Menu, Featured, Booking, etc.
│   └── ui/           # Reusable UI components
├── data/             # Menu items, testimonials, site config
└── lib/              # Utilities and constants
```

## Customization

- **Brand copy & contact:** `src/data/site.ts`
- **Menu items:** `src/data/menu.ts`
- **Featured dishes:** `src/data/featured.ts`
- **Images:** Replace Unsplash URLs in data files with your own

## License

MIT — free to use for portfolio and client projects.
