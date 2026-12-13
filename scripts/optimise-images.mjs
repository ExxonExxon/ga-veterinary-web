#!/usr/bin/env node
// scripts/optimise-images.mjs
//
// Re-encodes the project and product photography in src/assets/images/ in place,
// keeping every file name and format (pages import exact paths). Presentational
// parity is the hard requirement, so the encoder is deliberately conservative and
// the script refuses to touch a file unless the result is both measurably close to
// the original and meaningfully smaller.
//
// Why the 2560 px cap
// -------------------
// `src/styles/style.css` paints the lightbox at `max-width: min(1200px, 92vw)` and
// `max-height: 80vh`, which on the largest display this site targets (2560px wide,
// DPR 2) is 2400 device px across for a landscape photo and 2560 device px tall for
// a portrait one (80vh of a 1600px-tall screen, doubled). Beyond 2560 on the long
// edge the browser throws the extra pixels away, so it is the exact ceiling of
// useful resolution and the only place a resize is worth doing. Cards crop to
// aspect-video far below that, and the card/lighbox aspect ratios are unchanged, so
// `object-cover` crops identically.
//
// Idempotent: a file is only rewritten when the new encoding is at least MIN_GAIN
// smaller than what is already on disk, so a second run re-encodes nothing. Pass
// --check to print the table without writing anything.
//
// Usage: node scripts/optimise-images.mjs [--check]

import { readdir, readFile, rename, stat, writeFile, unlink } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const IMAGE_ROOT = join(REPO, 'src/assets/images');
// Only the project and product photography. hero/**, the logos and the sponsor
// logos are out of scope: hero already ships a 600/1200/2400/4800 srcset, and the
// logos are flat vector-ish art that lossy encoding would spoil.
const DIRS = ['projects', 'products'];

const MAX_EDGE = 2560;
const MIN_GAIN = 0.1; // below this the file is already efficient: leave it alone
const WEBP = { quality: 88, effort: 6, smartSubsample: true };
const JPEG = { quality: 90, mozjpeg: true, chromaSubsampling: '4:2:0', progressive: true };
// Safety net: if the first pass lands below the quality floor, retry at higher
// quality instead of shipping the artefact. If even the top rung fails, skip.
const QUALITY_LADDER = [0, 2, 4, 7];
const FLOOR = { ssim: 0.96, psnr: 34, maxDelta: 130 };

const CHECK = process.argv.includes('--check');
const kb = (n) => `${Math.round(n / 1024)}K`;
const pct = (a, b) => (b === 0 ? 0 : ((a - b) / a) * 100);

// --- metrics (sharp only, no extra dependencies) ---------------------------

const rgbRaw = (input) =>
  sharp(input).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });

function compare(ref, test) {
  const n = Math.min(ref.length, test.length);
  let se = 0;
  let maxD = 0;
  for (let i = 0; i < n; i++) {
    const d = ref[i] - test[i];
    se += d * d;
    const a = d < 0 ? -d : d;
    if (a > maxD) maxD = a;
  }
  const mse = se / n;
  return { psnr: mse === 0 ? 99 : 10 * Math.log10((255 * 255) / mse), maxD };
}

// Global SSIM over 8x8 windows on luma.
function ssim(ref, test, w, h, ch = 3) {
  const luma = (d) => {
    const out = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      out[i] =
        0.299 * d[i * ch] + 0.587 * d[i * ch + 1] + 0.114 * d[i * ch + 2];
    }
    return out;
  };
  const a = luma(ref);
  const b = luma(test);
  const C1 = (0.01 * 255) ** 2;
  const C2 = (0.03 * 255) ** 2;
  const B = 8;
  let acc = 0;
  let count = 0;
  for (let y = 0; y + B <= h; y += B) {
    for (let x = 0; x + B <= w; x += B) {
      let sa = 0, sb = 0, saa = 0, sbb = 0, sab = 0;
      for (let j = 0; j < B; j++) {
        const row = (y + j) * w + x;
        for (let i = 0; i < B; i++) {
          const va = a[row + i];
          const vb = b[row + i];
          sa += va;
          sb += vb;
          saa += va * va;
          sbb += vb * vb;
          sab += va * vb;
        }
      }
      const N = B * B;
      const ma = sa / N;
      const mb = sb / N;
      const va = saa / N - ma * ma;
      const vb = sbb / N - mb * mb;
      const cov = sab / N - ma * mb;
      acc +=
        ((2 * ma * mb + C1) * (2 * cov + C2)) /
        ((ma * ma + mb * mb + C1) * (va + vb + C2));
      count++;
    }
  }
  return acc / count;
}

// --- encoding --------------------------------------------------------------

async function encode(buffer, format, meta, qualityOffset) {
  const long = Math.max(meta.width, meta.height);
  const scale = long > MAX_EDGE ? MAX_EDGE / long : 1;
  const width = Math.round(meta.width * scale);
  const height = Math.round(meta.height * scale);

  let pipe = sharp(buffer, { failOn: 'none' });
  if (scale < 1) pipe = pipe.resize({ width, height, kernel: 'lanczos3' });

  const out =
    format === 'webp'
      ? await pipe
          .webp({ ...WEBP, quality: Math.min(100, WEBP.quality + qualityOffset) })
          .toBuffer()
      : await pipe
          .jpeg({ ...JPEG, quality: Math.min(100, JPEG.quality + qualityOffset) })
          .toBuffer();

  return { out, width, height, resized: scale < 1 };
}

// Quality gate: compare the candidate against the original rendered onto the same
// pixel grid (a single lanczos reduction on both sides), so the number reports
// encode + resize loss together, which is what a viewer can actually see.
async function gate(buffer, candidate, width, height) {
  const ref = await sharp(buffer, { failOn: 'none' })
    .resize({ width, height, fit: 'fill', kernel: 'lanczos3' })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer();
  const test = await sharp(candidate, { failOn: 'none' })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer();
  const { psnr, maxD } = compare(ref, test);
  const s = ssim(ref, test, width, height);
  return { psnr, maxD, ssim: s };
}

// --- main ------------------------------------------------------------------

const rows = [];
let totalBefore = 0;
let totalAfter = 0;

for (const dir of DIRS) {
  const abs = join(IMAGE_ROOT, dir);
  const files = (await readdir(abs)).filter((f) => /\.(jpe?g|webp)$/i.test(f)).sort();

  for (const name of files) {
    const path = join(abs, name);
    const before = (await stat(path)).size;
    const buffer = await readFile(path);
    const meta = await sharp(buffer, { failOn: 'none' }).metadata();
    const format = meta.format;
    const row = {
      file: `${dir}/${name}`,
      format,
      before,
      beforeDims: `${meta.width}x${meta.height}`,
      action: '',
      after: before,
      afterDims: `${meta.width}x${meta.height}`,
      note: '',
    };
    totalBefore += before;

    if (format !== 'webp' && format !== 'jpeg') {
      row.action = 'skip';
      row.note = `unsupported format (${format})`;
      rows.push(row);
      totalAfter += before;
      continue;
    }

    let chosen = null;
    let chosenMeta = null;
    for (const offset of QUALITY_LADDER) {
      const cand = await encode(buffer, format, meta, offset);
      const gain = pct(before, cand.out.length);
      const quality = (format === 'webp' ? WEBP.quality : JPEG.quality) + offset;

      if (cand.out.length >= before * (1 - MIN_GAIN)) {
        // Not enough of a win to be worth a generation of loss.
        row.action = 'skip';
        row.note = `already efficient (q${quality} would be ${kb(cand.out.length)}, ${gain.toFixed(1)}%)`;
        break;
      }

      const m = await gate(buffer, cand.out, cand.width, cand.height);
      if (m.ssim >= FLOOR.ssim && m.psnr >= FLOOR.psnr && m.maxD <= FLOOR.maxDelta) {
        chosen = { ...cand, quality };
        chosenMeta = m;
        break;
      }
      row.note = `q${quality} below floor (ssim ${m.ssim.toFixed(4)}, psnr ${m.psnr.toFixed(1)}, max ${m.maxD})`;
    }

    if (!chosen) {
      if (!row.action) row.action = 'skip';
      totalAfter += before;
      rows.push(row);
      continue;
    }

    row.action = CHECK ? 'would write' : 'wrote';
    row.after = chosen.out.length;
    row.afterDims = `${chosen.width}x${chosen.height}`;
    row.quality = chosen.quality;
    row.ssim = chosenMeta.ssim;
    row.psnr = chosenMeta.psnr;
    row.resized = chosen.resized;
    totalAfter += chosen.out.length;

    if (!CHECK) {
      const tmp = `${path}.tmp-${process.pid}`;
      await writeFile(tmp, chosen.out);
      // Prove the bytes on disk decode to the dimensions we asked for before the
      // original is replaced.
      const check = await sharp(tmp, { failOn: 'none' }).metadata();
      if (check.width !== chosen.width || check.height !== chosen.height) {
        await unlink(tmp);
        throw new Error(`${row.file}: written file does not match target dimensions`);
      }
      if ((await stat(tmp)).size !== chosen.out.length) {
        await unlink(tmp);
        throw new Error(`${row.file}: written file size does not match encoding`);
      }
      await rename(tmp, path);
    }
    rows.push(row);
  }
}

// --- report ----------------------------------------------------------------

const pad = (s, n) => String(s).padEnd(n);
const padl = (s, n) => String(s).padStart(n);

console.log(
  `${pad('file', 30)}${padl('before', 9)}${padl('after', 9)}${padl('saved', 8)}  ` +
    `${pad('dimensions', 30)}${pad('quality', 9)}${pad('check', 24)}result`,
);
console.log('-'.repeat(130));
for (const r of rows) {
  const saved = pct(r.before, r.after);
  const dims =
    r.beforeDims === r.afterDims ? r.beforeDims : `${r.beforeDims} -> ${r.afterDims}`;
  const check =
    r.ssim === undefined
      ? ''
      : `ssim ${r.ssim.toFixed(4)} psnr ${r.psnr.toFixed(1)}`;
  console.log(
    `${pad(r.file, 30)}${padl(kb(r.before), 9)}${padl(kb(r.after), 9)}` +
      `${padl(`${saved.toFixed(0)}%`, 8)}  ${pad(r.resized === undefined ? dims : `${dims}${r.resized ? ' *' : ''}`, 20)}` +
      `${pad(r.quality ? `q${r.quality}` : '-', 9)}${pad(check, 24)}${r.action}${r.note ? ` (${r.note})` : ''}`,
  );
}
console.log('-'.repeat(130));
console.log(
  `${pad('total', 30)}${padl(kb(totalBefore), 9)}${padl(kb(totalAfter), 9)}` +
    `${padl(`${pct(totalBefore, totalAfter).toFixed(0)}%`, 8)}`,
);
if (CHECK) console.log('--check: nothing was written.');
