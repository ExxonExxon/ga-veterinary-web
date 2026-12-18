import { defineConfig } from 'astro/config';

// One knob for the canonical origin. src/data/site.ts reads the same variable,
// so `site` here and every `<link rel="canonical">` agree at all times.
const site = (process.env.SITE_ORIGIN ?? 'https://ga-veterinary.com.au').replace(/\/+$/, '') + '/';

// Static Astro build for a hand-written marketing site.
// build.format 'directory' + trailingSlash 'always' means every route is a
// folder with index.html, so /about/ works and links carry a trailing slash.
// The dev server stays on 5173 so the existing Playwright config, whose
// webServer url is http://localhost:5173, keeps working unchanged.
export default defineConfig({
  site,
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
