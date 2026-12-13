import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base = (process.env.BASE_PATH || '/infloops-studio').replace(/\/$/, '');
for (const route of ['', 'work/', 'services/', 'studio/', 'contact/']) {
  const html = await readFile(`dist/${route}index.html`, 'utf8');
  assert.match(html, /<h1\b/); assert.match(html, /rel="canonical"/); assert.match(html, /application\/ld\+json/);
  assert.match(html, /Content-Security-Policy/); assert.doesNotMatch(html, /unsafe-inline|unsafe-eval|\sstyle=/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const value = match[1].split(/[?#]/)[0];
    if (!value.startsWith(`${base}/`)) continue;
    const local = value.slice(base.length);
    await access(`dist${local}${local.endsWith('/') ? 'index.html' : ''}`);
  }
  console.log(`OK ${base}/${route}: references, heading, metadata, strict CSP`);
}
for (const file of ['sitemap-index.xml', 'sitemap-0.xml', 'robots.txt', 'brand/og.png']) await access(`dist/${file}`);
console.log('OK sitemap, robots, Open Graph image');
