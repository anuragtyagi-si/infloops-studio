import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? htmlFiles(join(dir, entry.name)) : entry.name.endsWith('.html') ? [join(dir, entry.name)] : []))).flat();
}
for (const file of await htmlFiles('dist')) {
  let html = await readFile(file, 'utf8');
  const hashes = new Set();
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) if (!/\bsrc\s*=/.test(match[1]) && match[2]) hashes.add(`'sha256-${createHash('sha256').update(match[2]).digest('base64')}'`);
  const policy = `default-src 'self'; script-src 'self' ${[...hashes].join(' ')}; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests`;
  if (!/<meta charset=/i.test(html)) throw new Error(`Missing charset: ${file}`);
  html = html.replace(/<meta charset=[^>]*>/i, match => `${match}<meta http-equiv="Content-Security-Policy" content="${policy}">`);
  await writeFile(file, html);
}
console.log('Added exact-hash CSP to all HTML documents; no unsafe-inline.');
