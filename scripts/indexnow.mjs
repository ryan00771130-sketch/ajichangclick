import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const HOST = 'ajichang.click';
const KEY = 'a8f4c2e91b7d40369e5a1c8f2b4d6e01';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemaps = [
  'sitemap-main.xml',
  'sitemap-reviews.xml',
  'sitemap-compare.xml',
  'sitemap-topics.xml',
  'sitemap-guides.xml',
];

const urlSet = new Set();
for (const file of sitemaps) {
  const fullPath = path.join(DIST_DIR, file);
  if (!fs.existsSync(fullPath)) continue;
  const xml = fs.readFileSync(fullPath, 'utf8');
  for (const m of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
    urlSet.add(m[1]);
  }
}

const urlList = [...urlSet];
console.log(`Submitting ${urlList.length} URLs to IndexNow for ${HOST}...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log('IndexNow response status:', res.status, res.statusText);
const text = await res.text();
if (text) console.log(text);
