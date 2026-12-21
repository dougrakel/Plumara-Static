import { fileURLToPath } from "node:url";

/**
 * The path the site is served from. GitHub Pages project sites live under
 * `/<repo>/`; a custom domain or a user site lives at `/`. The deploy workflow
 * sets SITE_BASE from GitHub's own answer, so this default only matters locally.
 */
export function siteBase(): string {
  const raw = process.env.SITE_BASE ?? "/";
  return raw.endsWith("/") ? raw : `${raw}/`;
}

export const alias = { "@plumara/ui": fileURLToPath(new URL("./ui", import.meta.url)) };
