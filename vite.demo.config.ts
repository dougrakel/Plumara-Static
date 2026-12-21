import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { alias, siteBase } from "./vite.shared";

/** The demo is a single-page app with hash routes, built into dist/demo/. */
export default defineConfig({
  root: fileURLToPath(new URL("./demo", import.meta.url)),
  base: `${siteBase()}demo/`,
  publicDir: false,
  resolve: { alias },
  plugins: [react(), {
    name: "plumara-demo-logo",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "brand/plumara-logo-256.png", source: readFileSync(new URL("./public/brand/plumara-logo-256.png", import.meta.url)) });
    },
  }],
  build: { outDir: fileURLToPath(new URL("./dist/demo", import.meta.url)), emptyOutDir: true },
});
