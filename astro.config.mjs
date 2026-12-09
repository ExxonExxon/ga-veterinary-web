import { defineConfig } from 'astro/config';

// Static Astro build for a hand-written marketing site.
// build.format 'directory' + trailingSlash 'always' means every route is a
// folder with index.html, so /about/ works and links carry a trailing slash.
// The dev server stays on 5173 so the existing Playwright config, whose
// webServer url is http://localhost:5173, keeps working unchanged.
export default defineConfig({
  site: 'https://gamedical.com.au',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  server: {
    port: 5173,
  },
  devToolbar: {
    enabled: false,
  },
});
