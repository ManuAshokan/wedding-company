# Vesper & Vine — Wedding Photography & Film

The website for **Vesper & Vine**, a wedding photography & film studio: *the day, held still.*

🌐 **Live:** https://wedding-company-vesper.netlify.app/

## About

Vesper & Vine is an editorial, cinematic studio site for unhurried wedding photography and film. Warm film-art direction — ivory, espresso, clay and gold — paired with serif display type, film grain, and immersive scroll storytelling.

The experience is built around the feeling of the day being *held still*: slow reveals, held frames, quiet pacing.

## Features

- **Dawn / Dusk theme** — warm light and dark variants, persisted to `localStorage` (`vesper-theme`), no flash on load.
- **Cinematic motion** — GSAP ScrollTrigger + SplitText text reveals, Lenis smooth scroll, pinned horizontal "Selected Work" gallery with scroll progress.
- **WebGL hero** — React Three Fiber layer with analog light-leak / film-grain shader over the hero image; graceful fallback under `prefers-reduced-motion`.
- **Work gallery** — pinned horizontal scroll on desktop, scroll-snap on mobile, lightbox with arrow-key navigation.
- **Film section** — in-motion study dialog.
- **Inquiry** — client-validated form with `mailto:` + copy-to-clipboard fallback.

## Tech Stack

- Next.js 16 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- React 19 + TypeScript
- Tailwind CSS 4 (`@tailwindcss/turbopack`)
- GSAP, Lenis, Three.js + `@react-three/fiber`

## Getting Started

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
pnpm start
pnpm lint
```

## Content

All site copy and data live in [`lib/content.ts`](./lib/content.ts) — swap placeholder content there to go live.

## Deploy

Configured for Netlify: <https://wedding-company-vesper.netlify.app/>
(Next.js production build, static output — also Vercel-ready.)
