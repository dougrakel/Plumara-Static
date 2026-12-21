import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { alias, siteBase } from "./vite.shared";

const page = (path: string) => fileURLToPath(new URL(`./site/${path}`, import.meta.url));

export default defineConfig({
  root: fileURLToPath(new URL("./site", import.meta.url)),
  base: siteBase(),
  publicDir: fileURLToPath(new URL("./public", import.meta.url)),
  resolve: { alias },
  plugins: [react()],
  build: {
    outDir: fileURLToPath(new URL("./dist", import.meta.url)),
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        home: page("index.html"),
        notFound: page("404.html"),
        trust: page("trust/index.html"),
        comingSoon: page("coming-soon/index.html"),
        workflow: page("radiology-workflow/index.html"),
        referrals: page("referral-management/index.html"),
        reporting: page("radiology-reporting/index.html"),
        category: page("oral-radiology-case-management/index.html"),
        comparison: page("vs/dentread/index.html"),
        agreements: page("agreements/index.html"),
      },
    },
  },
});
