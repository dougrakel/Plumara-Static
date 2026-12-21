// Builds the static site into dist/:
//   1. the marketing pages (client bundle),
//   2. a throwaway server render of each page, poured into its HTML so the
//      pages work and read well before JavaScript loads,
//   3. the fictional-data demo into dist/demo/.
import { readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = join(root, "dist");
const siteConfig = join(root, "vite.site.config.ts");

await build({ configFile: siteConfig });

// Inside node_modules so the render can resolve react-dom; deleted afterwards.
const renderDir = join(root, "node_modules/.plumara-render");
try {
  const entry = join(root, "site/render.tsx");
  await build({
    configFile: siteConfig,
    logLevel: "warn",
    publicDir: false,
    build: { ssr: entry, outDir: renderDir, emptyOutDir: true, rolldownOptions: { input: entry, output: { entryFileNames: "render.mjs" } } },
  });
  const { pages } = await import(pathToFileURL(join(renderDir, "render.mjs")).href);
  for (const [name, render] of Object.entries(pages)) {
    const path = join(out, name);
    const html = await readFile(path, "utf8");
    if (!html.includes("<!--public-page-->")) throw new Error(`${name} is missing its render marker`);
    await writeFile(path, html.replace("<!--public-page-->", () => render()));
  }
} finally {
  await rm(renderDir, { recursive: true, force: true });
}

await writeFile(join(out, "robots.txt"), "User-agent: *\nAllow: /\n");
// GitHub Pages would otherwise run Jekyll, which skips files starting with "_".
await writeFile(join(out, ".nojekyll"), "");

await build({ configFile: join(root, "vite.demo.config.ts") });
