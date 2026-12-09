# GA Medical Veterinary

![License](https://img.shields.io/badge/License-ISC-blue.svg)

> Custom surgical devices for wildlife, marine mammals, fish, and birds.

## Description

GA Medical Veterinary is the online presence for a specialist who designs and manufactures bespoke surgical instruments and implants for animals. Every device is custom-made for the species and procedure from koala dental tools and whale needles to fixation pins and avian leg bands.

This site is for three audiences: wildlife veterinarians seeking instruments, potential sponsors and donors supporting the work, and a portfolio of past projects for the general public. It differs from a typical clinic site by leading with the **craft and the catalogue of engineering**, not appointment booking.

Built with **Astro** (static output) and **Tailwind CSS v3**, with no framework runtime and no backend. The old Vite build lives on in `src/*.html` as the pre-migration reference and is no longer served or built.

## Prerequisites

- **Runtime**: Node.js v18+ (v20 LTS recommended)
- **Package manager**: npm v9+

## Installation

```bash
git clone git@github.com:ExxonExxon/ga-veterinary-web.git
cd ga-veterinary-web
npm install
```

## Usage

```bash
npm run dev
```

The dev server runs at `http://localhost:5173` (Astro 7 starts it in the background; `npx astro dev status` and `npx astro dev stop` control it).

## Features

- **Multi-page site** Home, About, Projects, Contact, Privacy, and 404, sharing one design system.
- **Responsive by default** tested across 6 viewports from 375px mobile to 1920px desktop.
- **Ivory & Ink design system** a warm clinical palette (`#FAF7F1` paper, `#8A2F52` accent) defined once in Tailwind tokens.
- **Project lightbox** click any project image to enlarge, with keyboard support and focus return.
- **Contact form** spam honeypot and accessible success/error states built in. The submission backend is not built yet: production runs on VentraIP, where Netlify Forms does not exist.
- **Accessible (WCAG AA)** skip-link, visible focus rings, ARIA mobile menu, color-contrast-safe tokens.
- **SEO & sharing** per-page meta, Open Graph / Twitter cards, structured data, sitemap, responsive hero images.

## Configuration

| Variable | Status | Description |
|----------|--------|-------------|
| `VITE_WEB3FORMS_KEY` | Legacy | Leftover from an earlier Web3Forms backend. Not read by any code; safe to ignore. |

No environment variables are required to build or run. The contact form's submission backend is still to be built; see `AGENTS.md`.

## Development

```bash
npm run dev       # Astro dev server (localhost:5173, runs in the background)
npm run build     # production build → dist/
npm run preview   # Astro preview of the production build
npm run serve:dist  # foreground static server for dist/, used by the tests
```

Add a page: create `src/pages/<name>.astro`, render it through `BaseLayout.astro` with its title, description and `canonicalPath`, and add it to the nav and footer data in `src/data/site.ts`. Routes are clean URLs (`/about/`), not `.html`. See `AGENTS.md` for the full conventions checklist.

## Tests

```bash
npx playwright test                                    # full suite (6 viewports × 2 specs)
npx playwright test tests/hero-consistency.spec.js     # hero consistency only
```

The suite runs against a real browser at 6 viewport sizes. It is intentionally slow (`workers: 1`) run a targeted spec during development.

## Contributing

1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/my-thing`).
3. Commit changes (`git commit -am 'Add my thing'`).
4. Push (`git push origin feature/my-thing`).
5. Open a Pull Request.

## Changelog

See [Commits](https://github.com/ExxonExxon/ga-veterinary-web/commits/main) and [Releases](https://github.com/ExxonExxon/ga-veterinary-web/releases).

## Links

- Production today (old WordPress site): https://gamedical.com.au
- This build's preview: https://ga-veterinary.netlify.app
- Repository: https://github.com/ExxonExxon/ga-veterinary-web
- Issue tracker: https://github.com/ExxonExxon/ga-veterinary-web/issues

## License

ISC see the repository for licensing details.

---

## Verify

```bash
test -f README.md && [ "$(grep -c '^## ' README.md)" -ge 7 ] && echo OK
```