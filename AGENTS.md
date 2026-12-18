# AGENTS.md

## Project

**GA Medical Veterinary** (`ga-veterinary-web`) is the marketing site for Girius Antanaitis' micro business: bespoke surgical instruments and implants designed and manufactured for wildlife, marine mammals, fish, and avian patients (koala dental tools, whale needles, fixation pins, avian leg bands, sun-bear pelvic implant).

Production today is still the old GA Veterinary WordPress site at https://ga-veterinary.com, on the client's VentraIP hosting; `ga-veterinary.com.au` currently redirects there. This repository is the replacement: it is built and published to https://ga-veterinary.netlify.app, on the Netlify project `ga-veterinary` (managed by Tradsiee), and it has **never served the production domain**. The target is **https://ga-veterinary.com.au** (with `www` redirecting to the apex). `gamedical.com.au` is the separate GA Medical website and must remain untouched. The apex DNS cutover is pending the owner's approval. The Astro port lives on branch `relaunch/astro`. Do not describe the repository as live, and do not deploy without the owner's approval.

Audiences: wildlife vets seeking instruments, sponsors/donors, and the general public browsing the portfolio. The site leads with craft and engineering — there is no booking or storefront.

**Stack (no framework runtime):** Astro static output (`output: 'static'`, `build.format: 'directory'`, `trailingSlash: 'always'`) with `.astro` pages and components, styled with Tailwind CSS v3 through PostCSS, plus one vanilla JS entry for behaviour. There is no backend and no database. React/TypeScript packages in `package.json` are legacy residue — do not introduce React components or JSX.

## Repo map

| Path | Purpose |
|------|---------|
| `src/pages/*.astro` | One Astro page per route. Marketing pages: `index`, `about`, `projects`, `contact`, `privacy`, `404`. Preserved legacy pages: `bone-lever`, `craniotomyhook`, `needles`, `retractor`, `kocher-forceps`, `vgag`, `faq`, `custom-instruments`, `our-capabilities`. Routes are clean URLs (`/about/`), not `.html`, and the nine legacy paths are deliberately identical to the old WordPress URLs. |
| `src/components/InstrumentPage.astro` | The layout for the six instrument pages, rendered from `src/data/instruments.ts`. Copy provenance is recorded at the top of that file; do not add a claim it does not source. |
| `src/data/instruments.ts` | The six instruments: copy, specification rows, images, related links and the values `Product` schema may state. |
| `src/layouts/BaseLayout.astro` | Head, CSP, fonts, skip link, header, footer, main landmark. |
| `src/components/*.astro` | Shared shell and UI: header, mobile menu, footer, hero, section head, buttons, cards, JSON-LD. |
| `src/data/*.ts` | Single source for contact details, links, services, projects, press, sponsor and structured data. |
| `src/scripts/main.js` | All shared client behavior (mobile menu + focus trap, lightbox, nav/hero scroll states, copyright year, form). |
| `src/styles/style.css` | Tailwind layers + custom component classes; CSS custom props mirror the tokens in `tailwind.config.js`. |
| `src/assets/images/` | Site images by role: `hero/`, `general/`, `projects/`, `products/`, `sponsors/`, news/portrait at root. |
| `scripts/serve-dist.mjs` | Foreground static server for the built site; Playwright and parity checks run against `dist/`. |
| `scripts/seo-report.mjs` | Static SEO inventory of `dist/` (titles, descriptions, canonicals, headings, JSON-LD, sitemap coverage, orphans, broken internal links). `--check` exits non-zero on a defect. |
| `scripts/redirect-map.mjs` | All 46 legacy URL dispositions, in one place. `build-redirects.mjs` generates `public/_redirects` and `deploy/ventraip/redirects.conf` from it; `verify-redirects.mjs` checks both against `dist/`. Never hand-edit the two generated files. |
| `src/*.html` | **Pre-migration reference only.** The old Vite pages, kept unbuilt so the port can be compared against them. Never edit them; never assume they are the site. |
| `public/` | Copied verbatim to `dist/`: `sitemap.xml`, `robots.txt`, `llms.txt`, `_redirects`, `logo.png`, `koala-header.jpg`. |
| `tests/*.spec.js` | Playwright end-to-end tests (6 viewport projects, see below). |
| Docs | `README.md` (overview), `REDESIGN-NOTES.md` (design system rationale + contrast math), `seo-audit/FIX-LOG.md` (SEO/security history). |

Read the relevant files above before making changes, and keep consistent with the conventions below.

## Commands

```bash
npm run dev                          # Astro dev server → http://localhost:5173 (Astro 7 backgrounds itself)
npm run build                        # production build → dist/
npm run audit                        # build + SEO inventory + redirect verification
npm run audit:seo                    # node scripts/seo-report.mjs --check
npm run audit:redirects              # node scripts/verify-redirects.mjs
npm run preview                      # Astro preview of dist/
npm run serve:dist                   # foreground static server on :5173, used by tests
npx playwright test                  # full suite: 6 viewports, workers:1 — slow
npx playwright test tests/<file>.spec.js  # run one spec during development
```

## Conventions

### Pages & the shared shell
- One Astro page per route in `src/pages/`, rendering through `BaseLayout.astro`. Routes are clean URLs: `/`, `/about/`, `/projects/`, `/contact/`, `/privacy/`, `/faq/`, `/custom-instruments/`, `/our-capabilities/`, the six instrument paths (`/bone-lever/`, `/craniotomyhook/`, `/needles/`, `/retractor/`, `/kocher-forceps/`, `/vgag/`), and `404.html` for the error page. Add a new instrument by extending `src/data/instruments.ts` and creating a four-line page that renders `<InstrumentPage />`.
- Adding a page: create `src/pages/<name>.astro`, wrap it in `BaseLayout` with the page's title, description and `canonicalPath`, and add it to the nav and footer data in `src/data/site.ts`.
- Shared chrome lives in `src/components/` and must not be duplicated into pages. Change the component once.
- Per-page copy is authored in the page or in a small `src/data/*.ts` module. Never reintroduce the old generator: `scripts/build-pages.mjs` was retired because it had drifted from the HTML and would overwrite newer copy.

### Design tokens & styling
- Colors and fonts are defined **once** in `tailwind.config.js` ("Ivory & Ink — Warm Clinical" system: `paper` `#FAF7F1`, `ink` `#2B2822`, `accent` `#8A2F52`, `accentDeep`, `accentTint`, `surfaceAlt`, `line`, `success`, `error`, etc.) and mirrored as CSS custom props (`--paper`, `--ink`, `--accent`, …) at the top of `src/styles/style.css`. Do not hardcode new hex/rgb values in markup or CSS — reuse tokens; extend `tailwind.config.js` + `:root` together if a new token is truly needed. Contrast ratios are documented per token — keep them WCAG AA.
- Fonts: Inter (sans, `font-sans`) and Source Serif 4 (display serif, `font-serif`, used for headings). Google Fonts are loaded async with a `<noscript>` fallback in every head.
- Shared components live in `style.css` `@layer components`: `.card`, `.btn-primary`, `.btn-paper`, `.btn-ghost`, `.micro-label`, `.section-head`, `.card-media`/`.media-img`, `.skip-link`, `.footer-link`, `.nav-link`, `.desktop-nav-link`/`.mobile-nav-link`. Reuse them rather than restyling ad hoc.
- Layout is utility-first Tailwind (`max-w-6xl mx-auto px-6 md:px-10` container rhythm; generous `mt-36 md:mt-56` section spacing). Mobile-first: base styles target small screens, `md:`/`lg:`/`2xl:` vary up.
- See `REDESIGN-NOTES.md` before changing the visual design; it documents why the system looks the way it does.

### Accessibility (hard requirements)
- WCAG AA at every viewport. Keep: visible focus rings (`--ring`), skip link to `#main-content` (`tabindex="-1"` target), one `h1` per page in correct heading order, ARIA + `inert` + focus trap on the mobile menu, keyboard-operable lightbox (elements with `data-lightbox`), meaningful `alt` text on all images.
- Color must never be the only signal; interactive states need visible (non-color-only) changes where possible.

### Images & performance
- Content images ship as WebP when a `.webp` pair exists (e.g. `projects/sun-bear.webp`); keep the original `.jpg`/`.png` alongside.
- Every `<img>` declares `width`/`height` and `loading="lazy"` except the hero (`fetchpriority="high"`, `srcset` 600–4800w variants in `assets/images/hero/`). Match those patterns to avoid CLS and layout shifts.
- Raw/unoptimized photos live in the `GA Veterinray Webiste  Photos/` folder — never reference them from the site or commit them into `src/assets`.

### Head, SEO & sharing
- Per-page unique `<title>` and meta description (140–155 chars); canonical + `hreflang="en-AU"`, Open Graph and Twitter card tags with absolute `https://ga-veterinary.com.au/…` URLs.
- JSON-LD structured data per page: `Organization` + `WebSite` (shared `@id`), `WebPage`, and a page-specific `BreadcrumbList`. Keep `@id`s consistent between pages. Page-specific graphs live beside their page in `src/data/*StructuredData.ts`.
- The CSP is one constant in `src/data/site.ts`, emitted as a `<meta>` by `BaseLayout` and deliberately not duplicated as a header in `netlify.toml` (see `seo-audit/FIX-LOG.md` H9). It must keep allowing `behold.so` (Instagram widget) and Google Fonts.
- `public/sitemap.xml` lists exactly the indexable routes; `scripts/seo-report.mjs` fails when it and the build disagree. `robots.txt` stays permissive and names the AI crawlers. `llms.txt` describes the business and the key pages.
- The canonical origin is single-sourced: `SITE_ORIGIN` feeds `astro.config.mjs` `site` and `src/data/site.ts`, and every absolute URL in the structured data derives from it. Verify a change with `SITE_ORIGIN=https://staging.example npm run build` and grep the output for the production origin.
- Legacy URLs: any change to a route or a redirect goes through `scripts/redirect-map.mjs`, then `npm run audit:redirects`. Do not redirect a retired page to the homepage, and do not 301 a page to one that does not answer the same intent.

### Forms & external links
- The contact form posts to **native Netlify Forms**: `forms.provider = 'netlify'` in `src/data/site.ts`, with a honeypot (`netlify-honeypot="website"`). The form is registered in the Netlify project `ga-veterinary` as `contact`, and it was proven end to end on 13 December 2026 — stored submission, notification email, correct Reply-To. See `docs/forms-notifications-2026-12-13.md`. Do not change the provider or the form name.
- The notification recipient is configured in the Netlify dashboard (Forms → Submission notifications), not in the markup, and must not be changed until the client confirms his address.
- `deploy/ventraip/` holds a PHP endpoint from the superseded VentraIP plan. It is **not deployed, not in the build**, and must not be wired up. It is deliberately **not committed** — the remote is public — and exists only as unused material in the business folder.
- `privacy.html` names Netlify Forms as the data processor, which is now the correct processor.
- Donate (PayPal button id `N9DG984GYBSJE`), Instagram/Facebook/LinkedIn, emails, phones, PO Box and ABN are single-sourced in `src/data/site.ts`. Change them there.

### Instagram / Behold feed — do not modify
- The "Latest from Instagram" section (the `<div data-behold-id="bpAkzjfww0B7SFakeeEc">` plus the Behold widget loader script) is **intentional and working correctly**. It is a third-party embed; its rendering — including empty or placeholder-looking tiles in static screenshots and headless/automated environments — is expected and is **not** a bug.
- **Do not** redesign, replace, remove, restructure, restyle, or add fallbacks/gratuitous placeholders to the Instagram/Behold section unless the site owner explicitly requests it. Leave its markup, its loader script, and the CSP allowance for `behold.so` (and Google Fonts) intact.

### Testing & finishing
- The Playwright suite (tests in `tests/`, 6 viewports 375→1920, `workers: 1`) runs against the **built** site: `playwright.config.js` builds and starts `scripts/serve-dist.mjs` on `localhost:5173`. Astro 7's own dev and preview commands background themselves, which is why the static server exists. The full suite takes about five minutes — run a targeted spec during iteration and the full suite before finishing.
- Before claiming a change works: run `npm run build` and the relevant tests, and confirm the visual result in the browser at mobile and desktop widths.
- Commit style is conventional commits (`feat:`, `fix(scope):`, `chore:`); follow the contributing flow in `README.md`. `dist/`, `node_modules/`, `.env`, screenshot/audit output and other artifacts are git-ignored — don't commit them. The GitHub remote (`github.com/ExxonExxon/ga-veterinary-web`) is **public**, so internal notes, client data, DNS exports and audit artefacts must stay out of it.
- The repository is connected to the Netlify project with auto-publishing on branch `relaunch/astro`. `main` still holds the superseded Vite site; no push to `main` may happen without an explicit decision, because that could publish the wrong site.
- Work on a branch. `main` is never a working branch, and nothing is pushed or deployed without the owner's approval.
