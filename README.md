# Yash Pandey | Portfolio

A fast, lag-free, easy-to-customize developer portfolio built with React, Vite, and optional lightweight Three.js visuals.

## What Was Improved

- **Zero-lag performance**:
  - Removed the fake 1.5s blocking loader.
  - Eliminated `mousemove` React re-renders (mouse coordinates now flow through a mutable ref).
  - Removed heavy multi-pass post-processing (`EffectComposer`, `Bloom`, `Glitch`, `ChromaticAberration`, `Noise`) and reduced WebGL geometry/particle count.
  - Added `dpr={[1, 1.5]}` capping, lazy-loading for the 3D canvas, automatic pause when the tab is hidden, and a **Lite Mode / 3D** toggle in the navbar (auto-enabled on mobile and `prefers-reduced-motion`).
- **Easy navigation**:
  - Replaced 900ms-locked scroll-hijacking with smooth native scrolling, a sticky header, mobile drawer menu, active section highlighting, and shareable URL hashes (`#projects`, `#journey`, etc.).
- **Genuinely useful & free**:
  - **Projects**: Filterable showcase + automatic public repo sync from GitHub (`yashpnd4`) with offline fallback.
  - **Free AI/ML Roadmap**: Searchable, stage-filterable 28-topic study tracker with free resource links and `localStorage` progress saving.
  - **Contact**: Real links, copyable email/message draft, and optional free Web3Forms integration.

## Easy Customization

Edit a single file — `src/data/portfolio.js` — to update:
- Your name, bio, GitHub username, email, and social links (`PROFILE`)
- Optional free Web3Forms key for direct inbox submissions (`PROFILE.web3formsKey`)
- Featured projects (`FEATURED_PROJECTS`)
- Focus cards & stats (`CAPABILITIES`, `STATS`)
- Tech stack (`TECH_STACK`), AI/ML roadmap (`ROADMAP`), and FAQs (`FAQS`)

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Deploy the `dist/` folder for free on **GitHub Pages**, **Cloudflare Pages**, **Vercel**, or **Netlify**.
