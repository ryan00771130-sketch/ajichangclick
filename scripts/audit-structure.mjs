import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
const count = (s, re) => (s.match(re) || []).length;

for (const file of walk(process.argv[2] || 'dist')) {
  if (!/tutorials[\\/]/.test(file) || /tutorials[\\/]index\.html$/.test(file)) continue;
  const html = readFileSync(file, 'utf8');
  const h2 = html.match(/<h2[^>]*>/g) || [];
  const h3 = html.match(/<h3[^>]*>/g) || [];
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  const skipped = levels.some((l, i) => (i === 0 ? l > 1 : l - levels[i - 1] > 1));
  console.log(file, {
    h1: count(html, /<h1[\s>]/g),
    h2: h2.length,
    h2WithId: h2.filter((t) => /\sid=/.test(t)).length,
    h3: h3.length,
    h3WithId: h3.filter((t) => /\sid=/.test(t)).length,
    levelSkipped: skipped,
    table: count(html, /<table[\s>]/g),
    internalLinks: count(html, /<a [^>]*href="\/(?!\/)/g),
    jsonLdTypes: [...html.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((m) => m[1]).join(',')
  });
}
