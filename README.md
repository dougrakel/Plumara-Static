# Plumara-Static

A static copy of the [Plumara](https://www.plumara.dental/) website and its interactive product demo, kept for Doug Rakel's portfolio.

Plumara is a case-management platform for oral and maxillofacial teleradiology, built by Pluma Solutions LLC. This copy has no backend, no sign-in, and no contact form. The demo runs in the browser on fictional cases.

**Live site:** https://dougrakel.github.io/Plumara-Static/
**Demo:** https://dougrakel.github.io/Plumara-Static/demo/

## Folder Structure

| Path | Contents |
|---|---|
| `site/` | Marketing site pages and page components |
| `demo/` | Product demo with fictional data, served at `/demo/` |
| `src/` | Shared React components and styles from the Plumara web app |
| `ui/` | Plumara design system: tokens and base components |
| `public/` | Logos and screenshots, copied into the build as is |
| `scripts/build.mjs` | Builds the site, prerenders each page to HTML, then builds the demo |
| `.github/workflows/deploy.yml` | Builds and publishes to GitHub Pages |

## Run Locally

Requires Node 22 or later.

```bash
npm ci
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173/
```

`npm run typecheck` runs the TypeScript checks.

To build for the GitHub Pages path, set `SITE_BASE`:

```bash
SITE_BASE=/Plumara-Static/ npm run build
```

## Deployment

Each push to `main` builds the site and publishes it to GitHub Pages. The workflow can also be run by hand from the Actions tab. The Pages source is **GitHub Actions**.

## Differences From the Original Site

- Each page shows a "Portfolio showcase" note at the top.
- Contact sections, email addresses, and sales buttons are removed.
- The demo is served from this site at `/demo/`.
- Canonical links, `og:url`, `og:image`, structured data, the sitemap, and `llms.txt` are removed.
- Only the 404 error page is kept.

## License

© 2026 Pluma Solutions LLC. All rights reserved. This code is shared for portfolio viewing only.
