// Sanity checks on dist/: every internal link and asset resolves, every <img>
// has alt text, ids are unique, each page has one <h1>, a title and a description.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist');
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '').replace(/^(?=[^/])/, '/');
const unbase = (ref) => (BASE && (ref === BASE || ref.startsWith(BASE + '/')) ? ref.slice(BASE.length) || '/' : BASE ? null : ref);
const exists = (p) => stat(p).then(() => true, () => false);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const problems = [];
const pages = await walk(DIST);
const checked = new Set();

for (const file of pages) {
  const rel = '/' + path.relative(DIST, file);
  const html = await readFile(file, 'utf8');
  const note = (m) => problems.push(`${rel}: ${m}`);

  // Forwarding pages for moved addresses only need working links
  const isRedirect = html.includes('http-equiv="refresh"');
  if (!isRedirect) {
    if ((html.match(/<h1[\s>]/g) || []).length !== 1) note('expected exactly one <h1>');
    if (!/<title>[^<]{10,}<\/title>/.test(html)) note('missing <title>');
    if (!/<meta name="description" content="[^"]{30,}"/.test(html)) note('missing meta description');
  }
  for (const tag of html.match(/<img\b[^>]*>/g) || []) if (!/\salt="/.test(tag)) note(`img without alt: ${tag.slice(0, 80)}`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) note(`duplicate ids: ${[...new Set(dup)].join(', ')}`);

  const refs = new Set();
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) refs.add(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) m[1].split(',').forEach((s) => refs.add(s.trim().split(' ')[0]));
  for (const m of html.matchAll(/url\((\/[^)]+)\)/g)) refs.add(m[1]);

  for (const ref of refs) {
    if (!ref.startsWith('/') || ref.startsWith('//')) continue;
    const local = unbase(ref);
    if (local === null) { note(`link outside BASE_PATH: ${ref}`); continue; }
    const clean = local.split(/[?#]/)[0];
    if (checked.has(clean)) continue;
    checked.add(clean);
    const target = path.join(DIST, clean.endsWith('/') ? clean + 'index.html' : clean);
    if (!(await exists(target))) note(`broken link/asset: ${ref}`);
  }
}

// font files referenced from the stylesheet
const css = await readFile(path.join(DIST, 'assets/styles.css'), 'utf8');
for (const m of css.matchAll(/url\((\/[^)]*fonts\/[^)]+)\)/g)) { const f = unbase(m[1]); if (f === null || !(await exists(path.join(DIST, f)))) problems.push(`css: missing ${m[1]}`); }

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in ${pages.length} pages`);
  process.exit(1);
}
console.log(`check: ${pages.length} pages, ${checked.size} internal links/assets, all OK`);
