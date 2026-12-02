# RolloutX — Official Website

Website for **RolloutX** (https://rolloutx.tech), a technology startup building a cloud-native platform that helps software teams deploy, monitor and scale their products.

## Pages

- `index.html` — Home: platform overview, features, how it works, early access
- `products.html` — The RolloutX Platform: Deploy, Monitor, AI Assist + technology
- `projects.html` — Our projects with cover images
- `reviews.html` — Early-access customer reviews
- `about.html` — Company story, mission and company details
- `contact.html` — Early-access / contact form (opens email to hello@rolloutx.tech)
- `privacy.html`, `terms.html` — Legal pages

## Brand assets (`assets/`)

- `logo.svg` / `logo-white.svg` / `logo-mark.svg` — RolloutX logo (colour, white, mark only)
- `cover.svg` — 1200×630 social / Open Graph cover picture
- `hero-dashboard.svg` — dashboard illustration used on the home page
- `project-*.svg` — project cover pictures · `avatar-*.svg` — reviewer avatars
- `photo-*.svg` — real photographic images for the site: team, hero, founder, dashboard, engineers (photo embedded in SVG so it ships in this repo)

## Design system

Warm editorial theme (Dec 2026 redesign): warm paper `#FAF5EE`, soft ink `#1E2321`, flame `#E4572E`, deep teal `#0E7C66`, marigold `#F2A93B`. Type: Fraunces for display, Inter for body, Caveat for handwritten notes. Tokens live in `styles.css` `:root`.

## Tech

Plain HTML, CSS and vanilla JavaScript — no build step. Open `index.html` or serve the folder with any static host:

```bash
python3 -m http.server 8000
```

Deployable as-is to any static hosting (Vercel, Netlify, GitHub Pages, S3 + CloudFront, or a VPS) pointed at the `rolloutx.tech` domain.

## Contact

hello@rolloutx.tech · Salem, Tamil Nadu, India
