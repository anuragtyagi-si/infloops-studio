import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base = (process.env.BASE_PATH || '/infloops-studio').replace(/\/$/, '');
for (const route of ['', 'work/', 'services/', 'studio/', 'contact/']) {
  const html = await readFile(`dist/${route}index.html`, 'utf8');
  assert.match(html, /<h1\b/); assert.match(html, /rel="canonical"/); assert.match(html, /application\/ld\+json/);
  assert.match(html, /Content-Security-Policy/); assert.doesNotMatch(html, /unsafe-inline|unsafe-eval|\sstyle=/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  if (route === '' || route === 'work/') {
    const count = (html.match(/<article\b[^>]*class="project(?:\s|")/g) || []).length;
    const counters = [...html.matchAll(/class="project-visual-top"[^>]*>[\s\S]*?<span>(\d+) \/ (\d+)<\/span>/g)];
    assert.ok(count > 0, `${route || 'Home'} must render real project cards`);
    assert.equal(counters.length, count, 'Every project card must have a counter');
    counters.forEach((counter, index) => {
      assert.equal(Number(counter[1]), index + 1, 'Project cards must be numbered in order');
      assert.equal(Number(counter[2]), count, 'Project card total must match this page’s collection');
    });
    const range = html.match(route ? />01 — (\d+)</ : /SELECTED WORK \/ 01—(\d+)/);
    assert.ok(range, 'Project collection range must be present');
    assert.equal(Number(range[1]), count, 'Section range must match rendered project count');
  }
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
