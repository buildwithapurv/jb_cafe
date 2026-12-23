# JB Pavilion & Cafe — Static Website

A clean, classic, human-designed **static website** for **JB Pavilion & Cafe** (Budhel Bypass, Bhavnagar, Gujarat) — built with React + Vite, zero backend required, and ultra-fast on every low-end phone.

## Design Approach
- Classic match-day clubhouse & neighborhood cafe look (crisp white/paper `#F4F3EF`, deep ink charcoal `#171614`, cricket-ball red `#9E2121`, bold `Barlow Condensed` signage + clean `Work Sans`).
- Sharp architectural rules & scoreboard layout — zero AI-style cream/green/gold gradients, zero blur filters, zero heavy animations.

## Adding Real Photos, Videos & Verbatim Reviews
All content lives in one file: `client/src/data/siteData.js`.
- **Photos:** Save real compressed `.jpg`/`.webp` photos inside `client/public/media/` and add `{ src: '/media/turf.jpg', alt: '...', caption: '...' }` to `galleryPhotos`.
- **Video / Reel:** Save a short compressed `.mp4` in `client/public/media/` (or link a Reel URL) and set `featuredVideo: { type: 'mp4', src: '/media/reel.mp4', poster: '/media/poster.jpg' }`. Uses `preload="none"` so low-end phones never auto-buffer.
- **Verbatim Reviews:** Copy exact visitor reviews from Google Maps / Justdial into `verifiedQuotes: [{ author, rating, source, text }]`.

Until local files are added, the site shows **direct source links** to Instagram Reels/Posts (`@jb_pavilion_and_cafe`), Facebook, and Google Maps Photos, plus verified aggregate ratings (**Justdial 4.7/5 · 120+ ratings**, **Restaurant Guru 3.9/5 · 119 reviews**) — never fake stock photos or invented quotes.

## Run Commands
```bash
npm run install:all   # Install frontend packages
npm run dev           # Start local dev server (http://localhost:5173)
npm run build         # Build static bundle into client/dist/
npm run preview       # Preview the production static build
```
