import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brandsPath = path.join(ROOT, 'src/data/brands.json');
const publicDir = path.join(ROOT, 'public');
const outPath = path.join(publicDir, '_redirects');

const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'));
const lines = [
  '# Cloudflare Pages Redirects (Auto-generated)',
  '# /go/* uses 302 temporary redirect; no HTML output'
];

for (const brand of brands) {
  if (brand.goSlug && brand.affiliateTarget) {
    lines.push(`/go/${brand.goSlug} ${brand.affiliateTarget} 302`);
  }
}

if (lines.length > 2100) {
  console.warn(`[WARN] _redirects 条数 (${lines.length}) 超过 Cloudflare 2100 条建议上限`);
}

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(outPath, `${lines.join('\n')}\n`, 'utf8');
console.log(`[OK] Generated ${outPath} (${lines.length - 2} affiliate rules)`);
