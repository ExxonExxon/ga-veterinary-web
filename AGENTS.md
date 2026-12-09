# AGENTS.md

## Project

**GA Medical Veterinary** (`ga-veterinary-web`) is the marketing site for Girius Antanaitis' micro business: bespoke surgical instruments and implants designed and manufactured for wildlife, marine mammals, fish, and avian patients (koala dental tools, whale needles, fixation pins, avian leg bands, sun-bear pelvic implant).

Production today is still the old WordPress site at https://gamedical.com.au, on the client's VentraIP hosting. This repository is the replacement and has **never served the apex domain**; it is visible only at https://ga-veterinary.netlify.app. The Astro port lives on branch `relaunch/astro`. Do not describe the repository as live, and do not deploy without the owner's approval.

Audiences: wildlife vets seeking instruments, sponsors/donors, and the general public browsing the portfolio. The site leads with craft and engineering — there is no booking or storefront.

**Stack (no framework runtime):** Astro static output (`output: 'static'`, `build.format: 'directory'`, `trailingSlash: 'always'`) with `.astro` pages and components, styled with Tailwind CSS v3 through PostCSS, plus one vanilla JS entry for behaviour. There is no backend and no database. React/TypeScript packages in `package.json` are legacy residue — do not introduce React components or JSX.

## Repo map

| Path | Purpose |
|------|---------|
| `src/pages/*.astro` | One Astro page per route: `index`, `about`, `projects`, `contact`, `privacy`, `404`. Routes are clean URLs (`/about/`), not `.html`. |
| `src/layouts/BaseLayout.astro` | Head, CSP, fonts, skip link, header, footer, main landmark. |
| `src/components/*.astro` | Shared shell and UI: header, mobile menu, footer, hero, section head, buttons, cards, JSON-LD. |
| `src/data/*.ts` | Single source for contact details, links, services, projects, press, sponsor and structured data. |
| `src/scripts/main.js` | All shared client behavior (mobile menu + focus trap, lightbox, nav/hero scroll states, copyright year, form). |
| `src/styles/style.css` | Tailwind layers + custom component classes; CSS custom props mirror the tokens in `tailwind.config.js`. |
| `src/assets/images/` | Site images by role: `hero/`, `general/`, `projects/`, `products/`, `sponsors/`, news/portrait at root. |
| `scripts/serve-dist.mjs` | Foreground static server for the built site; Playwright and parity checks run against `dist/`. |
| `src/*.html` | **Pre-migration reference only.** The old Vite pages, kept unbuilt so the port can be compared against them. Never edit them; never assume they are the site. |
| `public/` | Copied verbatim to `dist/`: `sitemap.xml`, `robots.txt`, `logo.png`, `koala-header.jpg`. |
| `tests/*.spec.js` | Playwright end-to-end tests (6 viewport projects, see below). |
| Docs | `README.md` (overview), `REDESIGN-NOTES.md` (design system rationale + contrast math), `seo-audit/FIX-LOG.md` (SEO/security history). |

Read the relevant files above before making changes, and keep consistent with the conventions below.

## Commands

```bash
npm run dev                          # Astro dev server → http://localhost:5173 (Astro 7 backgrounds itself)
npm run build                        # production build → dist/
npm run preview                      # Astro preview of dist/
npm run serve:dist                   # foreground static server on :5173, used by tests
npm run preview                      # preview the production build
npx playwright test                  # full suite: 6 viewports, workers:1 — slow
npx playwright test tests/<file>.spec.js  # run one spec during development
```

## Conventions

### Pages & the shared shell
- One Astro page per route in `src/pages/`, rendering through `BaseLayout.astro`. Routes are clean URLs: `/`, `/about/`, `/projects/`, `/contact/`, `/privacy/`, and `404.html` for the error page.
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
- Per-page unique `<title>` and meta description (140–155 chars); canonical + `hreflang="en-AU"`, Open Graph and Twitter card tags with absolute `https://gamedical.com.au/…` URLs.
- JSON-LD structured data per page: `Organization` + `WebSite` (shared `@id`), `WebPage`, and a page-specific `BreadcrumbList`. Keep `@id`s consistent between pages. Page-specific graphs live beside their page in `src/data/*StructuredData.ts`.
- The CSP is one constant in `src/data/site.ts`, emitted as a `<meta>` by `BaseLayout` today and intended to become a real header in the `.htaccess` for VentraIP hosting. It must keep allowing `behold.so` (Instagram widget) and Google Fonts.
- The sitemap and `robots.txt` in `public/` still describe the old site. They must be regenerated for the clean URLs before launch (open in the relaunch issues).

### Forms & external links
- The contact form still carries `data-netlify` attributes, but production will run on VentraIP LiteSpeed, where Netlify Forms does not exist. The submission backend is not built yet: do not declare the form working, and do not remove the current wiring until the replacement endpoint is tested.
- `privacy.html` names Netlify Forms as the data processor. That statement must be updated when the real processor is known.
- Donate (PayPal button id `N9DG984GYBSJE`), Instagram/Facebook/LinkedIn, emails, phones, PO Box and ABN are single-sourced in `src/data/site.ts`. Change them there.

### Instagram / Behold feed — do not modify
- The "Latest from Instagram" section (the `<div data-behold-id="bpAkzjfww0B7SFakeeEc">` plus the Behold widget loader script) is **intentional and working correctly**. It is a third-party embed; its rendering — including empty or placeholder-looking tiles in static screenshots and headless/automated environments — is expected and is **not** a bug.
- **Do not** redesign, replace, remove, restructure, restyle, or add fallbacks/gratuitous placeholders to the Instagram/Behold section unless the site owner explicitly requests it. Leave its markup, its loader script, and the CSP allowance for `behold.so` (and Google Fonts) intact.

### Testing & finishing
- The Playwright suite (tests in `tests/`, 6 viewports 375→1920, `workers: 1`) runs against the **built** site: `playwright.config.js` builds and starts `scripts/serve-dist.mjs` on `localhost:5173`. Astro 7's own dev and preview commands background themselves, which is why the static server exists. The full suite takes about five minutes — run a targeted spec during iteration and the full suite before finishing.
- Before claiming a change works: run `npm run build` and the relevant tests, and confirm the visual result in the browser at mobile and desktop widths.
- Commit style is conventional commits (`feat:`, `fix(scope):`, `chore:`); follow the contributing flow in `README.md`. `dist/`, `node_modules/`, `.env`, screenshot/audit output and other artifacts are git-ignored — don't commit them.
- Work on a branch. `main` is never a working branch, and nothing is pushed or deployed without the owner's approval.
