import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://arelkair.dev",
  trailingSlash: "never",
  redirects: { "/": { status: 307, destination: "/home" } },
  build: { format: "file", inlineStylesheets: "always" },
  markdown: { syntaxHighlight: false },
  server: { port: 4321 },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
});
