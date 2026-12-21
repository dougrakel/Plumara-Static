# Plumara-Static

A static, portfolio copy of the [Plumara](https://www.plumara.dental/) website: the public
marketing pages plus the interactive product demo, which runs entirely in the browser on
fictional cases. There is no backend, no contact form, no sign-in and no real patient data.

Plumara is an oral & maxillofacial teleradiology case-management product by Pluma Solutions LLC.
This repository keeps only the presentation code the public site and demo need.

## What's here

| Path | What it is |
|---|---|
| `site/` | Page templates and page components for the marketing site |
| `demo/` | The fictional-data product demo (hash-routed single-page app, served at `/demo/`) |
| `src/` | Shared React components and styles from the Plumara web client |
| `ui/` | The Plumara design system (tokens and base components) |
| `public/` | Logos and screenshots copied into the build as-is |
| `scripts/build.mjs` | Builds the site, prerenders every page to HTML, then builds the demo |

## Run it locally

Needs Node 22 or later.

```bash
npm ci
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173/
```

`npm run typecheck` runs the TypeScript checks.

The site is built for the path it is served from. Locally that is `/`. To preview exactly what
GitHub Pages serves, build with `SITE_BASE=/Plumara-Static/ npm run build`.

## Deployment

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`
(or by running the workflow by hand from the Actions tab). It reads the Pages base path from
GitHub, so it works unchanged at `https://<user>.github.io/Plumara-Static/` or on a custom domain.

### Going public

1. **Settings → General → Danger Zone → Change visibility → Public.**
2. **Settings → Pages**: confirm *Source* is **GitHub Actions**.
3. Optional: add a custom domain under **Settings → Pages**, then re-run the workflow
   (Actions → Deploy to GitHub Pages → Run workflow) so links are rebuilt for the root path.

Note: on GitHub Pro, a Pages site published from a private repository is publicly reachable
by anyone with the URL. Only the source code stays private.

## Changes from the original site

- A "Portfolio showcase" note is shown at the top of every page.
- The contact section, sales and info email addresses and the "Let's talk" buttons are removed.
- The demo is served from this site at `/demo/` instead of a separate domain.
- Canonical links, `og:url`/`og:image`, structured data, the sitemap and `llms.txt` that pointed
  search engines at plumara.dental are removed.
- Only the 404 error page is kept, since GitHub Pages doesn't use the others.
