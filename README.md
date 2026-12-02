# Sarthiii web

VERIFIED: The site uses React, Vite, static prerendering, and a Cloudflare Worker for domain routing.

- `sarthi.fly` serves the professional portfolio.
- `icandobetter.tech` serves the Anatomy editorial doorway.
- The doorway redirects to `https://sarthi.fly/` after ten seconds unless the visitor interacts.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:5173`.

## Verify

```sh
npm run verify
```

VERIFIED: This command builds the site, checks Worker host routing, and runs seven Playwright tests.
The browser tests cover the portfolio, responsive layout, keyboard access, vertical scroll panels, cursor-controlled Anatomy product mechanisms, redirect cancellation, and the ten-second redirect.
The viewport checks cover widths of 320, 390, 768, and 1440 pixels.
Local browser checks use Brave when it exists at `/Applications/Brave Browser.app`.

## Deploy

Cloudflare deployment requires Wrangler authentication:

```sh
npx wrangler login
npm run deploy
```

VERIFIED: `wrangler.jsonc` declares custom domains for the apex and `www` forms of `sarthi.fly` and `icandobetter.tech`.
Cloudflare creates the DNS records and certificates for Worker custom domains.
Run deployment interactively the first time because existing DNS records can require confirmation.

REPORTED: `.github/workflows/deploy.yml` still deploys the static build to GitHub Pages when `main` changes.
That workflow does not deploy the Cloudflare Worker.
Treat Cloudflare as the canonical path for `sarthi.fly` until the workflow is changed.

## Edit

- `src/App.jsx`: portfolio text and markup.
- `src/projects.js`: selected project data.
- `src/styles.css`: portfolio visual system and responsive layout.
- `src/worker.js`: host-based routing for the two domains.
- `public/better/index.html`: doorway structure and editorial content.
- `public/better/styles.css`: technical editorial layout, responsive rules, and vertical panel styling.
- `public/better/site.js`: cancelable redirect timer.
- `public/better/raptor-engine-light.html`: interactive light-theme Anatomy Raptor 2 figure from the MIT-licensed Anatomy examples, restyled as a minimal background without card chrome.
- `public/assets/projects/`: interactive Anatomy SVG figures. Both sites embed them as SVG documents so mechanism control, idle motion, keyboard input, and reduced-motion preferences work.
- `public/nftgrok.png`: profile image, favicon source, and brand image.
- `public/fonts/`: self-hosted fonts and their license files.
