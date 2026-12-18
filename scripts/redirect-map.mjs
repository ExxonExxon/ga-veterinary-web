// scripts/redirect-map.mjs
//
// Single source of truth for what happens to the 46 legacy WordPress URLs of
// ga-veterinary.com.au when the Astro replacement goes live on Netlify. Every other
// artefact (public/_redirects, deploy/ventraip/redirects.conf) is generated from
// this file, and scripts/verify-redirects.mjs fails when they disagree with it.
//
// The dispositions come from docs/seo-content-gap-2026-12-10.md, section
// "Per-URL inventory and proposed disposition". They are decisions, not
// suggestions: do not edit a row here without changing that note and the
// columns below together.
//
// Rules of the map:
//   - `from` is the legacy path exactly as the live site served it, leading and
//     trailing slash included. It is never a clean-URL keepRoute.
//   - 301 `to` is an existing keepRoute that genuinely carries the same intent.
//     Nothing is redirected to the homepage and nothing is invented.
//   - 410 means the legacy URL is retired with no honest equivalent, so it has
//     no `to` at all. Theme-demo pages, orphaned image attachments and old
//     archives are the usual reason.
//   - A URL that the replacement serves itself gets no rule. That is the
//     `keepRoutes` list, and it plus the 34 rows below accounts for all 46.
//
// Usage:
//   node scripts/build-redirects.mjs     # write both generated files
//   node scripts/verify-redirects.mjs    # check map, files and built routes

// Date of the inventory the dispositions were decided on. Kept as a constant so
// the generated files stay byte-identical between runs (idempotent output).
export const INVENTORY_DATE = '2026-12-10';

// The clean-URL routes the replacement serves with a 200. These must never
// appear as a `from` in legacyUrlMap, and every 301 destination must be one of
// them. /404.html is not a route and is deliberately absent.
export const keepRoutes = [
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

// All 46 legacy URLs, in the order of the inventory table. Twelve of them are
// served as-is (the keepRoutes above); the other 34 appear once in the map
// below. validateMap() uses this list to reject a `from` that was never on the
// live site.
export const legacyUrls = [
  '/',
  '/about/',
  '/bone-lever/',
  '/client-item/3d-ocean/',
  '/client-item/activeden/',
  '/client-item/audiojungle/',
  '/client-item/codecanyon/',
  '/client-item/graphicriver/',
  '/client-item/themeforest/',
  '/client-item/videohive/',
  '/contact/',
  '/contact/koala-3/',
  '/craniotomyhook/',
  '/craniotomyhook/scalp-hook-dimensions/',
  '/craniotomyhook/scalp-hook/',
  '/craniotomyhook/surgical-scalp-hook/',
  '/custom-instruments/',
  '/custom-made-veterinary-instruments/',
  '/faq/',
  '/kocher-forceps/',
  '/needles/',
  '/offer-item/custome-designs/',
  '/offer-item/custome-designs/chirurgische-instrumente-mit-elektronischer-seriennummer/',
  '/offer-item/custome-designs/surgical-instruments-big-2/',
  '/offer-item/new-instrument-development/',
  '/offer-item/new-instrument-development/retractor/',
  '/offer-item/sourcing/',
  '/offer-item/sourcing/link-joint-part/',
  '/offer-item/sourcing/rasps/',
  '/offer-item/sourcing/retractor2/',
  '/our-capabilities/',
  '/portfolio-item/custom-design/',
  '/portfolio-item/design-engineering/',
  '/portfolio-item/design-engineering/cadretractor-2/',
  '/portfolio-item/design-engineering/cadretractor/',
  '/portfolio-item/manufacturing-capabilities/',
  '/portfolio-item/manufacturing-capabilities/cnc/',
  '/portfolio-types/applications/',
  '/portfolio-types/capabilities/',
  '/retractor/',
  '/site-map/',
  '/vgag/',
  '/vgag/gag-dental/',
  '/vgag/gag-exposure/',
  '/vgag/gag/',
  '/vgag/mammal-gag/',
];

// The 34 rows that replace a legacy URL. Each `from` appears exactly once.
export const legacyUrlMap = [
  // --- 301: the legacy URL has a genuine equivalent in the replacement ----
  {
    from: '/craniotomyhook/scalp-hook-dimensions/',
    to: '/craniotomyhook/',
    status: 301,
    reason: 'Hook dimensions image attachment; the dimensions belong on the surviving hook page.',
  },
  {
    from: '/craniotomyhook/scalp-hook/',
    to: '/craniotomyhook/',
    status: 301,
    reason: 'Scalp hook image attachment; the parent hook page is the only equivalent.',
  },
  {
    from: '/craniotomyhook/surgical-scalp-hook/',
    to: '/craniotomyhook/',
    status: 301,
    reason: 'Duplicate hook image attachment for the same instrument as the parent page.',
  },
  {
    from: '/contact/koala-3/',
    to: '/contact/',
    status: 301,
    reason: 'Contact-page image attachment; the contact page remains the enquiry route.',
  },
  {
    from: '/custom-made-veterinary-instruments/',
    to: '/projects/',
    status: 301,
    reason: 'Thin veterinary gateway page; the projects directory now lists the veterinary work.',
  },
  {
    from: '/offer-item/custome-designs/',
    to: '/custom-instruments/',
    status: 301,
    reason: 'Custom design service summary; the custom instruments page carries the same intent.',
  },
  {
    from: '/offer-item/new-instrument-development/',
    to: '/custom-instruments/',
    status: 301,
    reason: 'Empty development placeholder; the custom instruments page describes that work.',
  },
  {
    from: '/offer-item/sourcing/',
    to: '/our-capabilities/',
    status: 301,
    reason: 'Empty manufacturing placeholder; sourcing and manufacturing live on the capabilities page.',
  },
  {
    from: '/portfolio-item/custom-design/',
    to: '/custom-instruments/',
    status: 301,
    reason: 'Empty project placeholder; custom design is the matching service page.',
  },
  {
    from: '/portfolio-item/design-engineering/',
    to: '/our-capabilities/',
    status: 301,
    reason: 'Design and engineering detail; the capabilities page covers modelling and prototyping.',
  },
  {
    from: '/portfolio-item/manufacturing-capabilities/',
    to: '/our-capabilities/',
    status: 301,
    reason: 'Manufacturing detail; the capabilities page covers the manufacturing methods.',
  },
  {
    from: '/vgag/gag-dental/',
    to: '/vgag/',
    status: 301,
    reason: 'Dental gag image attachment; the veterinary gag page is the same instrument.',
  },
  {
    from: '/vgag/gag-exposure/',
    to: '/vgag/',
    status: 301,
    reason: 'Gag exposure image attachment; the veterinary gag page is the same instrument.',
  },
  {
    from: '/vgag/gag/',
    to: '/vgag/',
    status: 301,
    reason: 'Gag image attachment; the veterinary gag page is the same instrument.',
  },
  {
    from: '/vgag/mammal-gag/',
    to: '/vgag/',
    status: 301,
    reason: 'Mammal gag image attachment; the veterinary gag page is the same instrument.',
  },

  // --- 410: retired, no honest equivalent ---------------------------------
  {
    from: '/client-item/3d-ocean/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/client-item/activeden/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/client-item/audiojungle/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/client-item/codecanyon/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/client-item/graphicriver/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/client-item/themeforest/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/client-item/videohive/',
    to: null,
    status: 410,
    reason: 'Theme demo template page, not a client project; no equivalent page exists.',
  },
  {
    from: '/offer-item/custome-designs/chirurgische-instrumente-mit-elektronischer-seriennummer/',
    to: null,
    status: 410,
    reason: 'German-captioned instrument image attachment; no page will carry it.',
  },
  {
    from: '/offer-item/custome-designs/surgical-instruments-big-2/',
    to: null,
    status: 410,
    reason: 'General instrument image attachment; no page identifies which instrument it shows.',
  },
  {
    from: '/offer-item/new-instrument-development/retractor/',
    to: null,
    status: 410,
    reason: 'Retractor image attachment with unverified identity; no matching instrument page.',
  },
  {
    from: '/offer-item/sourcing/link-joint-part/',
    to: null,
    status: 410,
    reason: 'Joint-part image attachment; no page describes this part.',
  },
  {
    from: '/offer-item/sourcing/rasps/',
    to: null,
    status: 410,
    reason: 'Rasp image attachment; there is no rasp page in the replacement.',
  },
  {
    from: '/offer-item/sourcing/retractor2/',
    to: null,
    status: 410,
    reason: 'Retractor image attachment with no verified product identity.',
  },
  {
    from: '/portfolio-item/design-engineering/cadretractor/',
    to: null,
    status: 410,
    reason: 'CAD image attachment; the retractor case study does not carry it.',
  },
  {
    from: '/portfolio-item/design-engineering/cadretractor-2/',
    to: null,
    status: 410,
    reason: 'Duplicate CAD image attachment; no page carries it.',
  },
  {
    from: '/portfolio-item/manufacturing-capabilities/cnc/',
    to: null,
    status: 410,
    reason: 'CNC image attachment; the capabilities page does not carry it.',
  },
  {
    from: '/portfolio-types/applications/',
    to: null,
    status: 410,
    reason: 'Legacy taxonomy archive; no archive is proposed on the replacement.',
  },
  {
    from: '/portfolio-types/capabilities/',
    to: null,
    status: 410,
    reason: 'Legacy taxonomy archive; no archive is proposed on the replacement.',
  },
  {
    from: '/site-map/',
    to: null,
    status: 410,
    reason: 'Old human-facing sitemap; the XML sitemap is not an equivalent page.',
  },
];

// Structural checks on the map itself. Returns human-readable error strings;
// an empty array means the map is usable. Called by both the generator (so bad
// data never reaches a file) and the verifier.
export function validateMap() {
  const errors = [];

  const legacySet = new Set(legacyUrls);
  const keepSet = new Set(keepRoutes);
  const seenFrom = new Set();
  const fromSet = new Set(legacyUrlMap.map((rule) => rule.from));

  for (const rule of legacyUrlMap) {
    const where = rule.from ?? '(missing from)';
    const extra = Object.keys(rule).filter((k) => !['from', 'to', 'status', 'reason'].includes(k));
    if (extra.length) errors.push(`${where}: unexpected field(s) ${extra.join(', ')}`);

    // Path shape: leading and trailing slash, no host, no query string.
    if (typeof rule.from !== 'string' || !rule.from.startsWith('/') || !rule.from.endsWith('/')) {
      errors.push(`${where}: from must start and end with "/"`);
    }
    if (typeof rule.from === 'string' && (rule.from.includes('://') || rule.from.includes('?'))) {
      errors.push(`${where}: from must be a root-relative path without a query string`);
    }

    // No duplicate source.
    if (seenFrom.has(rule.from)) errors.push(`${where}: duplicate from (each legacy URL may only appear once)`);
    seenFrom.add(rule.from);

    // Every source must be a real legacy URL.
    if (!legacySet.has(rule.from)) errors.push(`${where}: from is not one of the 46 legacy URLs`);

    // Status is only 301 or 410 in this map.
    if (rule.status !== 301 && rule.status !== 410) {
      errors.push(`${where}: status must be 301 or 410, got ${JSON.stringify(rule.status)}`);
    }

    if (typeof rule.reason !== 'string' || rule.reason.trim().length < 10) {
      errors.push(`${where}: reason must be a short human sentence`);
    }

    if (rule.status === 301) {
      // Destination must exist in the replacement, never be the homepage, and
      // never be another legacy source (that would be a chain).
      if (typeof rule.to !== 'string' || !rule.to.startsWith('/') || !rule.to.endsWith('/')) {
        errors.push(`${where}: a 301 needs a to path starting and ending with "/"`);
      } else {
        if (!keepSet.has(rule.to)) errors.push(`${where}: to ${rule.to} is not a keepRoute (200) route`);
        if (rule.to === '/') errors.push(`${where}: nothing may be redirected to the homepage`);
        if (fromSet.has(rule.to)) errors.push(`${where}: to ${rule.to} is itself a legacy from (chains are not allowed)`);
      }
    } else {
      // 410 has no destination at all.
      if (rule.to !== null) errors.push(`${where}: a 410 must have to: null, got ${JSON.stringify(rule.to)}`);
    }

    // keepRoutes and from must be disjoint: a kept URL needs no rule.
    if (keepSet.has(rule.from)) errors.push(`${where}: from is a keepRoute and needs no redirect`);
  }

  // Every legacy URL that is not kept must appear exactly once as a from.
  for (const url of legacyUrls) {
    if (!keepSet.has(url) && !fromSet.has(url)) errors.push(`${url}: legacy URL has no rule and is not a keepRoute`);
  }

  // The 14 kept routes answer 200 and must all be served by the replacement.
  for (const route of keepRoutes) {
    if (!legacySet.has(route) && !['/projects/', '/privacy/'].includes(route)) {
      errors.push(`${route}: keepRoute is neither a legacy URL nor a known new route`);
    }
  }

  return errors;
}
