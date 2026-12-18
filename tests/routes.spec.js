// @ts-check
const { test, expect } = require('@playwright/test');

// Route-level guard for the pages that make up the relaunch: the nine preserved
// legacy paths, the four original marketing pages, and the error page.
//
// Runs on one browser project only (mobile-390). The SEO inventory in
// scripts/seo-report.mjs already checks titles, descriptions, headings, JSON-LD
// and links statically; this spec exists to catch what only a browser can:
// a route that stops answering 200, a missing canonical at runtime, or content
// that overflows the viewport on a phone.
const ROUTES = [
  '/',
  '/about/',
  '/projects/',
  '/contact/',
  '/privacy/',
  '/faq/',
  '/custom-instruments/',
  '/our-capabilities/',
  '/bone-lever/',
  '/craniotomyhook/',
  '/needles/',
  '/retractor/',
  '/kocher-forceps/',
  '/vgag/',
];

const ORIGIN = 'https://ga-veterinary.com.au';

test.describe('Relaunch routes', () => {
  // One viewport is enough for a route guard: the rest of the suite covers the
  // layout at six widths, and the static inventory covers the metadata.
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-390', 'Runs once, on the phone viewport');
  });

  for (const route of ROUTES) {
    test(`${route} answers 200 with one h1 and a self-canonical`, async ({ page }) => {
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `${route} status`).toBe(200);

      const h1s = page.locator('main h1, header h1');
      await expect(h1s).toHaveCount(1);
      await expect(h1s).not.toHaveText(/^\s*$/);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(new URL(route, ORIGIN).href);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow, `${route} horizontal overflow in px`).toBeLessThanOrEqual(1);
    });
  }

  test('an unknown path answers 404 with the noindex error page', async ({ page }) => {
    // /404.html itself is a real file and is served as 200 by a static server;
    // the status only becomes 404 for an unknown path. Both matter: the status
    // for crawlers, the meta tag for the page itself.
    const response = await page.goto('/this-page-does-not-exist/', {
      waitUntil: 'domcontentloaded',
    });
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle(/Page Not Found/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex/
    );
  });
});
