import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const MANIFEST = path.join(ROOT, '.cache/images.json');

let images = {};
export function loadImages() {
  if (!existsSync(MANIFEST)) throw new Error('Run `npm run images` first (missing .cache/images.json).');
  images = JSON.parse(readFileSync(MANIFEST, 'utf8'));
  return images;
}
export const imageInfo = (key) => {
  const i = images[key];
  if (!i) throw new Error(`Unknown image "${key}"`);
  return i;
};

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Plain text from a string that may hold <em>, <br> or entities (for meta tags, alt text).
export const plain = (s = '') =>
  String(s).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Uppercase that follows Greek typographic rules: accents (tonos) drop in capitals.
export const caps = (s = '') =>
  String(s).normalize('NFD').replace(/́/g, '').normalize('NFC').toUpperCase();

export const srcOf = (key, w = 1200) => {
  const i = imageInfo(key);
  const best = i.widths.find((x) => x >= w) ?? i.widths[i.widths.length - 1];
  return `/img/${key}-${best}.webp`;
};

/**
 * Responsive <img>. `sizes` describes the rendered width; eager images get
 * fetchpriority=high (use only for the hero / LCP image).
 */
export function img(key, { alt = '', sizes = '100vw', eager = false, cls = '', attrs = '' } = {}) {
  const i = imageInfo(key);
  const srcset = i.widths.map((w) => `/img/${key}-${w}.webp ${w}w`).join(', ');
  const fallback = srcOf(key, 1200);
  return `<img src="${fallback}" srcset="${srcset}" sizes="${sizes}" width="${i.width}" height="${i.height}" alt="${esc(plain(alt))}"${
    eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'
  }${cls ? ` class="${cls}"` : ''} style="background-color:${i.color}"${attrs ? ' ' + attrs : ''}>`;
}

export const formatPrice = (n, lang) =>
  new Intl.NumberFormat(lang === 'el' ? 'el-GR' : 'en-GB', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(n);

// ---------------------------------------------------------------- icons
// 24×24 line icons drawn for this site; stroke follows currentColor.
const P = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
  wave: '<path d="M2.5 9c2.4 0 2.4-2 4.75-2S9.6 9 12 9s2.4-2 4.75-2S19.1 9 21.5 9"/><path d="M2.5 14c2.4 0 2.4-2 4.75-2S9.6 14 12 14s2.4-2 4.75-2 2.35 2 4.75 2"/><path d="M2.5 19c2.4 0 2.4-2 4.75-2S9.6 19 12 19s2.4-2 4.75-2 2.35 2 4.75 2"/>',
  kitchen: '<path d="M7 3v7a2 2 0 0 0 2 2v9"/><path d="M5 3v5M9 3v5"/><path d="M17 21V3c-2.2 1.4-3 4-3 7v3h3"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7.5 6.5h2"/><path d="M9.5 13.5c1 .8 2 .8 3 0s2-.8 3 0"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.2" r=".6" fill="currentColor"/>',
  terrace: '<path d="M3 20h18"/><path d="M5 20v-7h14v7"/><path d="M9 13v7M15 13v7"/><path d="M4 9.5 12 4l8 5.5"/>',
  parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M10 17V7h3.2a3 3 0 0 1 0 6H10"/>',
  ac: '<rect x="3" y="4" width="18" height="8" rx="2"/><path d="M6.5 9h11"/><path d="M8 15.5c0 1.5-1 2-1 3.5M12 15.5c0 1.5-1 2-1 3.5M16 15.5c0 1.5-1 2-1 3.5"/>',
  bath: '<path d="M3 12h18v2.5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V12z"/><path d="M6 12V6a2 2 0 0 1 3.7-1"/><path d="M7 19.5 6 21M17 19.5l1 1.5"/>',
  bed: '<path d="M3 18v-7.5a1.5 1.5 0 0 1 1.5-1.5h15a1.5 1.5 0 0 1 1.5 1.5V18"/><path d="M3 15h18"/><path d="M3 18v2M21 18v2"/><path d="M6 9V6.5A1.5 1.5 0 0 1 7.5 5h9A1.5 1.5 0 0 1 18 6.5V9"/>',
  sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3v-5z"/><path d="M5 18v2M19 18v2"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.2a3.2 3.2 0 0 1 0 5.8"/><path d="M17 14.3a5.5 5.5 0 0 1 3.5 5.2"/>',
  size: '<path d="M4 9V4h5M20 15v5h-5M4 4l6.5 6.5M20 20l-6.5-6.5"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  accessible: '<circle cx="12" cy="4.5" r="1.6"/><path d="M7 8.5h10M12 8.5v5.5"/><path d="M9.2 13.8a4.8 4.8 0 1 0 6.3 5.2"/><path d="M12 14h3.5l2 4.5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>',
  stairs: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  quote: '<path d="M10 7.5C6.5 8.5 5 11 5 14.5V18h5v-5H7.3c.2-2 1.2-3.3 3.2-4z"/><path d="M19 7.5c-3.5 1-5 3.5-5 7V18h5v-5h-2.7c.2-2 1.2-3.3 3.2-4z"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".7" fill="currentColor"/>',
  facebook: '<path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H8.6v3h2.7V21"/>',
  tiktok: '<path d="M14 3.5v11.2a3.8 3.8 0 1 1-3.8-3.8"/><path d="M14 3.5c.4 2.6 2.2 4.4 5 4.6"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  pinterest: '<circle cx="12" cy="12" r="9"/><path d="M10.6 20.6 12 14.3"/><path d="M11.9 14.4c.5 1 1.4 1.3 2.3 1.3 2.3 0 3.7-2.3 3.7-5 0-3-2.5-4.9-5.6-4.9-3.5 0-5.6 2.4-5.6 5 0 1.3.5 2.6 1.6 3"/>',
  x: '<path d="M4 4l16 16M20 4 4 20" transform="scale(.85) translate(2.1 2.1)"/>',
};
export const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] ?? ''}</svg>`;

// ---------------------------------------------------------------- logo
// A redrawn version of the Aegean Seasons mark: the wave-lines of the four
// seasons above a serif wordmark. Text follows currentColor.
const waves = [
  ['#C9714A', 0], ['#D6A24A', 1], ['#7A8450', 2], ['#5E9BB8', 3], ['#2D5A7E', 4], ['#8C6E9E', 5],
]
  .map(([c, i]) => {
    const x = 4 + i * 5.2;
    return `<path d="M${x} 2c-2.2 3 2.2 5 0 8s2.2 5 0 8 2.2 5 0 8" stroke="${c}"/>`;
  })
  .join('');

export const logo = (label = 'Aegean Seasons') => `
<svg class="logo" viewBox="0 0 196 44" role="img" aria-label="${esc(label)}">
  <g fill="none" stroke-width="1.5" stroke-linecap="round">${waves}</g>
  <text x="42" y="22" class="logo__word" font-size="19" letter-spacing="2.4" fill="currentColor">AEGEAN</text>
  <text x="42" y="40" class="logo__script" font-size="15" font-style="italic" fill="currentColor">Seasons</text>
  <text x="106" y="38.5" class="logo__small" font-size="6.2" letter-spacing="2.2" fill="currentColor">APARTMENTS</text>
</svg>`;
