#!/usr/bin/env node
// scripts/verify-redirects.mjs
//
// Checks the redirect map, the two generated files and the built site against
// each other, without a browser and without a server.
//
//   1. validateMap()            structural rules from scripts/redirect-map.mjs
//   2. public/_redirects        every map rule present, nothing extra
//   3. redirects.conf           every map rule present, nothing extra, markers
//   4. dist/                    each 301 destination and each keepRoute built,
//                               plus dist/404.html whenever the map has 410 rows
//   5. 410 rows                 /404.html on Netlify, no destination on Apache
//
// Usage:
//   node scripts/verify-redirects.mjs                 # missing routes fail
//   node scripts/verify-redirects.mjs --allow-missing # missing routes warn
//
// --allow-missing exists because the instrument, FAQ and service pages can be
// under construction while this runs: their routes are decided, not yet built.
// Any other defect still fails. Exit code 0 = clean, 1 = at least one error.

import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { keepRoutes, legacyUrlMap, validateMap } from './redirect-map.mjs';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(REPO, 'dist');
const NETLIFY_FILE = join(REPO, 'public', '_redirects');
const APACHE_FILE = join(REPO, 'deploy', 'ventraip', 'redirects.conf');

const argv = process.argv.slice(2);
const allowMissing = argv.includes('--allow-missing');

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

// ---------------------------------------------------------------- 1. the map

for (const error of validateMap()) fail(`map: ${error}`);

const expected = new Map(legacyUrlMap.map((rule) => [rule.from, rule]));

// --------------------------------------------------- 2. parse generated files

// A rule as the named file should express it. A 301 points at its clean target.
// A 410 has no content destination: Netlify needs a file that exists in the
// publish directory, so retired rows point at the built /404.html (measured on
// the live deploy, 13 December 2026: a self-reference or an omitted destination
// is served as 404, not 410). Apache's `Redirect gone` takes no destination at
// all, and parseApache normalises that to the source path.
const NOT_FOUND = '/404.html';
const expectTo = (rule, flavour) => {
  if (rule.status === 301) return rule.to;
  return flavour === 'netlify' ? NOT_FOUND : rule.from;
};

async function readText(path) {
  try {
    return await readFile(path, 'utf8');
  } catch {
    return null;
  }
}

// public/_redirects: `#` comments, blank lines, `/from/  /to/  status`.
function parseNetlify(text) {
  const rules = [];
  text.split('\n').forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const parts = trimmed.split(/\s+/);
    if (parts.length !== 3) {
      fail(`_redirects:${index + 1}: expected "from to status", got ${JSON.stringify(line)}`);
      return;
    }
    rules.push({ from: parts[0], to: parts[1], status: parts[2], line: index + 1 });
  });
  return rules;
}

// redirects.conf: `Redirect 301 /from/ /to/` and `Redirect gone /from/`.
function parseApache(text) {
  const rules = [];
  text.split('\n').forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const parts = trimmed.split(/\s+/);
    if (parts[0] !== 'Redirect') {
      fail(`redirects.conf:${index + 1}: not a Redirect line: ${JSON.stringify(line)}`);
      return;
    }
    const [, status, from, to] = parts;
    if (!from) {
      fail(`redirects.conf:${index + 1}: Redirect line has no source path: ${JSON.stringify(line)}`);
      return;
    }
    // `Redirect gone /path/` takes no destination; `Redirect 301 /from/ /to/`
    // does. Normalise both to the shape the map uses (410 -> to: null).
    if (status === 'gone') {
      if (to !== undefined) fail(`redirects.conf:${index + 1}: "Redirect gone ${from}" must not have a destination`);
      rules.push({ from, to: from, status: '410', line: index + 1 });
    } else {
      rules.push({ from, to: to ?? null, status, line: index + 1 });
    }
  });
  return rules;
}

// Compare one file's parsed rules with the map, in both directions.
function compare(fileName, rules, flavour) {
  const seen = new Set();

  for (const rule of rules) {
    const mapped = expected.get(rule.from);
    if (!mapped) {
      fail(`${fileName}:${rule.line}: ${rule.from} is not in redirect-map.mjs`);
      continue;
    }
    if (seen.has(rule.from)) fail(`${fileName}:${rule.line}: duplicate rule for ${rule.from}`);
    seen.add(rule.from);

    if (rule.status !== String(mapped.status)) {
      fail(`${fileName}:${rule.line}: ${rule.from} is ${rule.status} here and ${mapped.status} in the map`);
    }
    const wanted = expectTo(mapped, flavour);
    if ((rule.to ?? null) !== wanted) {
      fail(`${fileName}:${rule.line}: ${rule.from} points at ${rule.to ?? '(nothing)'}, expected ${wanted}`);
    }
    // 5. a 410 must never point at a real page: only the source itself or the
    // built /404.html fallback is allowed, so a gone URL cannot turn into a 301.
    if (mapped.status === 410 && rule.to !== null && rule.to !== rule.from && rule.to !== NOT_FOUND) {
      fail(`${fileName}:${rule.line}: 410 ${rule.from} must not have a different destination (${rule.to})`);
    }
  }

  for (const rule of legacyUrlMap) {
    if (!seen.has(rule.from)) fail(`${fileName}: missing rule for ${rule.from} (${rule.status})`);
  }
}

const netlifyText = await readText(NETLIFY_FILE);
let netlifyRules = [];
if (netlifyText === null) fail('public/_redirects: file not found (run scripts/build-redirects.mjs)');
else {
  netlifyRules = parseNetlify(netlifyText);
  compare('_redirects', netlifyRules, 'netlify');
}

const apacheText = await readText(APACHE_FILE);
if (apacheText === null) fail('deploy/ventraip/redirects.conf: file not found (run scripts/build-redirects.mjs)');
else {
  if (!apacheText.includes('# BEGIN legacy URLs')) fail('redirects.conf: missing "# BEGIN legacy URLs" marker');
  if (!apacheText.includes('# END legacy URLs')) fail('redirects.conf: missing "# END legacy URLs" marker');
  const apacheRules = parseApache(apacheText);
  compare('redirects.conf', apacheRules, 'apache');
  checkOrdering('redirects.conf', apacheRules);
}

// ------------------------------------------- 3. do the destinations exist yet?

// Clean URL route -> dist/<route>/index.html, root -> dist/index.html.
const distFile = (route) => (route === '/' ? join(DIST, 'index.html') : join(DIST, route.slice(1), 'index.html'));

const destinations = new Set();
for (const rule of legacyUrlMap) if (rule.status === 301 && rule.to) destinations.add(rule.to);
for (const route of keepRoutes) destinations.add(route);

const missing = [];
for (const route of [...destinations].sort()) {
  if (!existsSync(distFile(route))) missing.push(route);
}
for (const route of missing) {
  const message = `${route} has no dist/${route.slice(1)}index.html (route not built yet)`;
  if (allowMissing) warn(message);
  else fail(message);
}

// The Netlify 410 rows point at /404.html, so that file must be in the publish
// directory; without it the retired URLs regress to 404 at deploy time. The
// site always builds it, so a miss is an error even under --allow-missing.
if (legacyUrlMap.some((rule) => rule.status === 410) && !existsSync(join(DIST, '404.html'))) {
  fail('dist/404.html is missing but the map has 410 rows: Netlify would serve 404, not 410 (run npm run build)');
}

// ------------------------------------------------- 4. ordering / prefix hazards

// mod_alias Redirect matches by path prefix and the first match wins, and
// Netlify's _redirects is first-match too. A deeper rule must therefore be
// emitted before any rule whose source is its parent path, or the child
// inherits the parent's destination (a 410 child would quietly become a 301).
function checkOrdering(fileName, rules) {
  const position = new Map(rules.map((rule, index) => [rule.from, index]));
  for (const parent of rules) {
    if (parent.status !== '301') continue;
    for (const child of rules) {
      if (child.from === parent.from || !child.from.startsWith(parent.from)) continue;
      if ((position.get(child.from) ?? 0) > (position.get(parent.from) ?? 0)) {
        fail(
          `${fileName}: ${child.from} (${child.status}) is emitted after its prefix parent ${parent.from} (301); the child must come first`
        );
      }
    }
  }
}

checkOrdering('_redirects', netlifyRules);

// ---------------------------------------------------------------- report

for (const message of errors) console.error(`ERROR ${message}`);
for (const message of warnings) console.error(`WARN  ${message}`);

const counts = {
  301: legacyUrlMap.filter((rule) => rule.status === 301).length,
  410: legacyUrlMap.filter((rule) => rule.status === 410).length,
};
// keepRoutes is every route that must answer 200: 12 legacy paths that stay
// where they were, plus 2 routes the old site never had (/projects/, /privacy/).
const summary = `${legacyUrlMap.length} legacy rules (${counts[301]} x 301, ${counts[410]} x 410), ${keepRoutes.length} routes must answer 200, ${missing.length} route(s) not built yet`;
console.log(
  `${errors.length === 0 ? 'PASS' : 'FAIL'}  ${summary}, ${errors.length} error(s), ${warnings.length} warning(s)`
);

process.exitCode = errors.length === 0 ? 0 : 1;
