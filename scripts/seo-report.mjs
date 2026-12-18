#!/usr/bin/env node
// scripts/seo-report.mjs
//
// Static SEO inventory of a built site. Parses dist/ without a browser so the
// same numbers can be reproduced before and after a change, and so CI can fail
// on a regression instead of a human re-reading pages.
//
// Usage:
//   node scripts/seo-report.mjs                      # human summary
//   node scripts/seo-report.mjs --json docs/x.json    # machine-readable
//   node scripts/seo-report.mjs --md docs/x.md        # markdown table
//   node scripts/seo-report.mjs --check               # non-zero exit on a defect
//
// Checks, per page: unique title (30-65 chars) and description (140-155 chars),
// exactly one non-empty h1, a self-referencing canonical on the configured
// origin, robots directive, JSON-LD types, internal link count, images missing
// alt/width/height/loading.
// Site-wide: sitemap equals the built indexable routes, no route is orphaned
// (no internal link from another page), no duplicate titles or descriptions.

import { readFile, readdir, writeFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(REPO, 'dist');
const ORIGIN = (process.env.SITE_ORIGIN || 'https://ga-veterinary.com.au').replace(/\/$/, '');

const argv = process.argv.slice(2);
const argOf = (name) => {
  const i = argv.indexOf(name);
  return i === -1 ? null : argv[i + 1] ?? null;
};
const jsonOut = argOf('--json');
const mdOut = argOf('--md');
const check = argv.includes('--check');

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[2] ?? m[3] ?? m[4] ?? '') : null;
};

const textOf = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();

async function walk(dir, filter = (name) => name.endsWith('.html')) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p, filter)));
    else if (filter(entry.name)) out.push(p);
  }
  return out;
}

const routeOf = (file) => {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
};

const pages = [];
for (const file of (await walk(DIST)).sort()) {
  const html = await readFile(file, 'utf8');
  const route = routeOf(file);
  const head = html.slice(0, html.indexOf('</head>') + 7);

  const titleTag = (head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] ?? '';
  const metaTags = [...head.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const findMeta = (key, value) => {
    const tag = metaTags.find(
      (t) => (attr(t, key) || '').toLowerCase() === value.toLowerCase()
    );
    return tag ? attr(tag, 'content') : null;
  };
  const canonicalTag = (head.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) || [])[0];
  const canonical = canonicalTag ? attr(canonicalTag, 'href') : null;

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => textOf(m[1]));
  // Heading outline as written, in document order, across the whole body: the
  // hero h1, then main, then the footer's h2 micro-labels.
  const headingLevels = [];
  for (const m of html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    if (m[2].replace(/<[^>]+>/g, '').trim()) headingLevels.push(Number(m[1]));
  }
  const body = html.slice(html.indexOf('<body'));
  const main = (body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || [])[1] ?? body;

  const ldTypes = [];
  // Unresolved template literals, `undefined` and unserved source paths have all
  // shipped in JSON-LD here before. Catch them in the built file, not the source.
  const ldBadStrings = [];
  for (const m of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      const walkStrings = (value) => {
        if (typeof value === 'string') {
          if (/\$\{|undefined|\/src\/assets\//.test(value)) ldBadStrings.push(value);
        } else if (Array.isArray(value)) value.forEach(walkStrings);
        else if (value && typeof value === 'object') Object.values(value).forEach(walkStrings);
      };
      walkStrings(data);
      const push = (node) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) return node.forEach(push);
        if (node['@type']) ldTypes.push([].concat(node['@type']).join('+'));
        if (node['@graph']) push(node['@graph']);
      };
      push(data);
    } catch {
      ldTypes.push('INVALID-JSON');
    }
  }

  // Internal links are counted from the whole body (header and footer count for
  // crawl discovery); prose, word counts and images are counted from <main>.
  const anchors = [...body.matchAll(/<a\b[^>]*>/gi)].map((m) => m[0]);
  const pageUrl = new URL(route, ORIGIN + '/');
  const internal = [];
  for (const href of anchors.map((t) => attr(t, 'href'))) {
    if (!href || href.startsWith('#') || href.startsWith('//')) continue;
    // Skip any scheme except the site's own origin (mailto:, tel:, https://elsewhere).
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) && !href.startsWith(ORIGIN)) continue;
    const resolved = new URL(href, pageUrl);
    if (resolved.origin !== new URL(ORIGIN).origin) continue;
    internal.push(resolved.pathname);
  }

  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);

  pages.push({
    route,
    title: textOf(titleTag),
    titleLength: textOf(titleTag).length,
    description: findMeta('name', 'description'),
    descriptionLength: (findMeta('name', 'description') || '').length,
    robots: findMeta('name', 'robots'),
    canonical,
    canonicalSelf: canonical === new URL(route, ORIGIN + '/').href,
    h1: h1s,
    headingLevels,
    h1Count: h1s.filter(Boolean).length,
    words: textOf(main).split(' ').filter(Boolean).length,
    ldTypes: [...new Set(ldTypes)],
    ldBadStrings: [...new Set(ldBadStrings)],
    internalLinks: [...new Set(internal)],
    images: imgs.length,
    imagesMissingAlt: imgs.filter((t) => !attr(t, 'alt')).length,
    imagesMissingDimensions: imgs.filter((t) => !attr(t, 'width') || !attr(t, 'height')).length,
    imagesMissingLazy: imgs.filter((t) => !/fetchpriority=["']high/i.test(t) && !attr(t, 'loading')).length,
    indexable: !/noindex/i.test(findMeta('name', 'robots') || ''),
  });
}

const indexableRoutes = pages.filter((p) => p.indexable).map((p) => p.route);

// Every path the build can actually serve: routes and static files. Internal
// links are checked against this, so a link to a route that was renamed or a
// redirect source that is about to disappear fails the report.
const servable = new Set();
for (const file of await walk(DIST)) {
  const rel = '/' + relative(DIST, file).split(sep).join('/');
  if (rel.endsWith('/index.html')) servable.add(rel.slice(0, -'index.html'.length));
  else if (rel === '/index.html') servable.add('/');
  else servable.add(rel);
}
async function walkAll(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walkAll(p)));
    else out.push(p);
  }
  return out;
}
for (const file of await walk(DIST, () => true)) {
  const rel = '/' + relative(DIST, file).split(sep).join('/');
  servable.add(rel);
}

// Sitemap coverage
let sitemapRoutes = [];
try {
  const xml = await readFile(join(DIST, 'sitemap.xml'), 'utf8');
  sitemapRoutes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].trim().replace(ORIGIN, '') || '/'
  );
} catch {
  sitemapRoutes = [];
}

const inbound = new Map(indexableRoutes.map((r) => [r, 0]));
for (const p of pages) {
  for (const link of p.internalLinks) {
    if (inbound.has(link) && link !== p.route) inbound.set(link, inbound.get(link) + 1);
  }
}
const orphans = indexableRoutes.filter((r) => r !== '/' && (inbound.get(r) || 0) === 0);

const titles = pages.map((p) => p.title);
const descriptions = pages.map((p) => p.description || '');
const dupTitles = [...new Set(titles.filter((t, i) => titles.indexOf(t) !== i))];
const dupDescriptions = [
  ...new Set(descriptions.filter((d, i) => d && descriptions.indexOf(d) !== i)),
];

const issues = [];
const fail = (msg) => issues.push(msg);
for (const p of pages) {
  if (p.titleLength < 30 || p.titleLength > 65) fail(`${p.route}: title ${p.titleLength} chars`);
  if (p.descriptionLength < 140 || p.descriptionLength > 155)
    fail(`${p.route}: description ${p.descriptionLength} chars`);
  if (p.h1Count !== 1) fail(`${p.route}: ${p.h1Count} non-empty h1`);
  if (!p.canonicalSelf) fail(`${p.route}: canonical ${p.canonical ?? 'missing'}`);
  if (p.route !== '/404.html' && !p.indexable) fail(`${p.route}: noindex outside 404`);
  if (p.ldTypes.includes('INVALID-JSON')) fail(`${p.route}: invalid JSON-LD`);
  if (p.headingLevels[0] !== 1) fail(`${p.route}: first heading is h${p.headingLevels[0]}`);
  for (let i = 1; i < p.headingLevels.length; i += 1) {
    if (p.headingLevels[i] > p.headingLevels[i - 1] + 1) {
      fail(`${p.route}: heading order skips h${p.headingLevels[i - 1]} -> h${p.headingLevels[i]}`);
    }
  }
  if (p.imagesMissingAlt > 0) fail(`${p.route}: ${p.imagesMissingAlt} image(s) without alt`);
  if (p.imagesMissingDimensions > 0)
    fail(`${p.route}: ${p.imagesMissingDimensions} image(s) without width/height`);
  for (const bad of p.ldBadStrings) fail(`${p.route}: unresolved JSON-LD value ${JSON.stringify(bad)}`);
}
for (const p of pages) {
  for (const link of p.internalLinks) {
    if (servable.has(link) || servable.has(`${link}/`) || servable.has(`${link}index.html`)) continue;
    fail(`${p.route}: internal link ${link} has no built destination`);
  }
}
for (const r of indexableRoutes) if (!sitemapRoutes.includes(r)) fail(`sitemap missing ${r}`);
for (const r of sitemapRoutes) if (!indexableRoutes.includes(r)) fail(`sitemap lists unbuilt ${r}`);
for (const r of orphans) fail(`orphan (no inbound internal link): ${r}`);
for (const t of dupTitles) fail(`duplicate title: ${t}`);
for (const d of dupDescriptions) fail(`duplicate description: ${d}`);

const totals = {
  pages: pages.length,
  indexable: indexableRoutes.length,
  sitemapUrls: sitemapRoutes.length,
  orphans: orphans.length,
  productSchemaPages: pages.filter((p) => p.ldTypes.some((t) => t.includes('Product'))).length,
  faqSchemaPages: pages.filter((p) => p.ldTypes.some((t) => t.includes('FAQPage'))).length,
  imagesMissingAlt: pages.reduce((n, p) => n + p.imagesMissingAlt, 0),
  imagesMissingDimensions: pages.reduce((n, p) => n + p.imagesMissingDimensions, 0),
  internalLinks: pages.reduce((n, p) => n + p.internalLinks.length, 0),
  words: pages.reduce((n, p) => n + p.words, 0),
  defects: issues.length,
};

const report = { origin: ORIGIN, generatedAt: new Date().toISOString().slice(0, 10), totals, issues, pages, sitemapRoutes, orphans };

if (jsonOut) {
  await writeFile(jsonOut, JSON.stringify(report, null, 2) + '\n');
  console.log(`wrote ${relative(REPO, jsonOut)}`);
}

if (mdOut) {
  const lines = [
    `# Built-site SEO inventory — ${report.generatedAt}`,
    '',
    `Origin: ${ORIGIN} · routes: ${totals.pages} · indexable: ${totals.indexable} · sitemap: ${totals.sitemapUrls} · defects: ${totals.defects}`,
    '',
    '| Route | Title (chars) | Desc (chars) | h1 | Words | Schema | Inbound |',
    '|---|---|---|---|---:|---|---:|',
    ...pages
      .slice()
      .sort((a, b) => a.route.localeCompare(b.route))
      .map(
        (p) =>
          `| \`${p.route}\` | ${p.titleLength} | ${p.descriptionLength} | ${p.h1Count} | ${p.words} | ${
            p.ldTypes.join(', ') || '—'
          } | ${inbound.get(p.route) ?? '—'} |`
      ),
    '',
    '## Defects',
    '',
    ...(issues.length ? issues.map((i) => `- ${i}`) : ['- none']),
    '',
  ];
  await writeFile(mdOut, lines.join('\n'));
  console.log(`wrote ${relative(REPO, mdOut)}`);
}

if (!jsonOut && !mdOut) {
  console.log(JSON.stringify(totals, null, 2));
  console.log('\nPages');
  for (const p of pages.sort((a, b) => a.route.localeCompare(b.route))) {
    console.log(
      `  ${p.route.padEnd(28)} t=${String(p.titleLength).padEnd(3)} d=${String(p.descriptionLength).padEnd(3)} h1=${p.h1Count} w=${String(p.words).padEnd(4)} ${
        p.ldTypes.join(',') || '—'
      }`
    );
  }
  console.log('\nDefects');
  for (const i of issues) console.log('  - ' + i);
  if (!issues.length) console.log('  none');
}

if (check && issues.length) {
  console.error(`\n${issues.length} SEO defect(s)`);
  process.exit(1);
}
