// Builds responsive WebP renditions of every photo in src/photos.
// Output: dist/img/<folder>/<name>-<width>.webp, plus .cache/images.json
// (intrinsic sizes + dominant colour) consumed by the HTML build.
// Renditions are cached: an unchanged source is never re-encoded.
import sharp from 'sharp';
import { readdir, mkdir, stat, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'src/photos');
const OUT = path.join(ROOT, 'dist/img');
const MANIFEST = path.join(ROOT, '.cache/images.json');
export const WIDTHS = [480, 800, 1200, 1800, 2400];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const prev = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {};
const manifest = {};
const files = await walk(SRC);
let encoded = 0;

for (const file of files) {
  const rel = path.relative(SRC, file).replace(/\\/g, '/');
  const key = rel.replace(/\.[^.]+$/, '');
  const { mtimeMs, size } = await stat(file);
  const img = sharp(file).rotate();
  const meta = await img.metadata();
  const widths = WIDTHS.filter((w) => w < meta.width * 1.05);
  if (!widths.length || widths[widths.length - 1] < meta.width * 0.9) widths.push(meta.width);
  const outDir = path.join(OUT, path.dirname(rel));
  await mkdir(outDir, { recursive: true });

  const cached = prev[key];
  const fresh =
    cached && cached.mtimeMs === mtimeMs && cached.bytes === size &&
    cached.widths.every((w) => existsSync(path.join(OUT, `${key}-${w}.webp`)));

  if (!fresh) {
    for (const w of widths) {
      await sharp(file).rotate().resize({ width: w, withoutEnlargement: true })
        .webp({ quality: w <= 800 ? 74 : 70, effort: 5, smartSubsample: true })
        .toFile(path.join(OUT, `${key}-${w}.webp`));
    }
    encoded++;
  }
  const { dominant } = fresh ? { dominant: null } : await sharp(file).stats();
  manifest[key] = {
    width: meta.width,
    height: meta.height,
    widths,
    color: fresh ? cached.color : `rgb(${dominant.r},${dominant.g},${dominant.b})`,
    mtimeMs,
    bytes: size,
  };
}

await mkdir(path.dirname(MANIFEST), { recursive: true });
await writeFile(MANIFEST, JSON.stringify(manifest, null, 1));
console.log(`images: ${files.length} sources, ${encoded} re-encoded`);
