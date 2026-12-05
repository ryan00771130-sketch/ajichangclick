import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clients.json'), 'utf8'));
const tutorials = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tutorials.json'), 'utf8'));
const whitelist = new Set(clients.map((c) => c.officialDomain).filter(Boolean));

const urls = new Set();
for (const c of clients) if (c.officialUrl) urls.add(c.officialUrl);
for (const t of tutorials) {
  for (const item of [...(t.issues || []), ...(t.faqs || [])]) {
    if (item.sourceUrl) urls.add(item.sourceUrl);
  }
}

for (const u of urls) {
  try {
    const res = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(8000) });
    const html = await res.text();
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '(无标题)';
    const finalHost = new URL(res.url).hostname;
    console.log({
      url: u,
      status: res.status,
      finalUrl: res.url,
      title: title.slice(0, 60),
      inWhitelist: whitelist.has(finalHost)
    });
  } catch (err) {
    console.log({ url: u, status: 'ERROR', error: String(err), inWhitelist: false });
  }
}
