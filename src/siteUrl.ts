/**
 * Every internal link and asset goes through here, so the same build works at a
 * GitHub Pages project path (`/Plumara-Static/`) or at the root of a custom domain.
 * Vite fills `BASE_URL` from the `base` option, which the build script reads from `SITE_BASE`.
 */
export function siteUrl(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
