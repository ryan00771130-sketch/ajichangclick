import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
if (!fs.existsSync(DIST_DIR)) {
  console.log('[SKIP] dist/ 尚未构建，跳过文章结构门禁。');
  process.exit(0);
}

const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/site.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/brands.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clients.json'), 'utf8'));
const tutorials = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tutorials.json'), 'utf8'));

const EXPECTED_H2_IDS = [
  'what-is-it',
  'platform-support',
  'usage-steps',
  'common-issues',
  'faq-section',
  'related-reading'
];
const officialDomains = new Set(clients.map((c) => c.officialDomain).filter(Boolean));
const brandNames = brands.map((b) => b.name).filter(Boolean);
const errors = [];

const tutDir = path.join(DIST_DIR, 'tutorials');
if (!fs.existsSync(tutDir)) {
  console.error('[FAIL] dist/tutorials 不存在');
  process.exit(1);
}

for (const entry of fs.readdirSync(tutDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const slug = entry.name;
  const filePath = path.join(tutDir, slug, 'index.html');
  if (!fs.existsSync(filePath)) continue;

  const html = fs.readFileSync(filePath, 'utf8');
  const rel = `tutorials/${slug}/index.html`;
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[1] : '';

  const h1Count = (mainHtml.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) errors.push(`${rel}: <h1> 数量为 ${h1Count}（必须为 1）`);

  const h2Matches = [...mainHtml.matchAll(/<h2\b([^>]*)>/gi)];
  if (h2Matches.length !== 6) {
    errors.push(`${rel}: <h2> 数量为 ${h2Matches.length}（必须为 6）`);
  } else {
    const ids = h2Matches.map((m) => (m[1].match(/\bid=["']([^"']+)["']/i) || [])[1] || '');
    if (JSON.stringify(ids) !== JSON.stringify(EXPECTED_H2_IDS)) {
      errors.push(`${rel}: <h2> id 顺序不匹配 (${ids.join(', ')})`);
    }
  }

  const h3Matches = [...mainHtml.matchAll(/<h3\b([^>]*)>([\s\S]*?)<\/h3>/gi)];
  for (const m of h3Matches) {
    if (!/\bid=["'][^"']+["']/i.test(m[1])) errors.push(`${rel}: 存在无 id 的 <h3>`);
  }

  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/gi)].map((m) => +m[1]);
  if (levels.some((l, i) => (i === 0 ? l > 1 : l - levels[i - 1] > 1))) {
    errors.push(`${rel}: 标题层级跳级`);
  }

  const secSplit = mainHtml.split(/<h2\b[^>]*>/i);
  for (const idx of [3, 4, 5]) {
    const secHtml = secSplit[idx] || '';
    const secH3 = [...secHtml.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)];
    if (secH3.length < 2) errors.push(`${rel}: 第 ${idx} 节 <h3> 数量不足 2 个`);
    if (idx === 5) {
      for (const q of secH3) {
        const text = q[1].replace(/<[^>]+>/g, '').trim();
        if (!/[？?]$/.test(text)) errors.push(`${rel}: FAQ <h3> 非问句: ${text}`);
      }
    }
  }

  const sec2 = secSplit[2] || '';
  if (!/<table[\s>]/i.test(sec2)) errors.push(`${rel}: 第 2 节缺少原生 <table>`);

  const allIds = new Set([...mainHtml.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]));
  for (const a of mainHtml.matchAll(/href=["']#([^"']+)["']/gi)) {
    if (!allIds.has(a[1])) errors.push(`${rel}: 锚点 #${a[1]} 目标 id 不存在`);
  }

  const geoMatch = mainHtml.match(/<[^>]*data-geo-summary[^>]*>([\s\S]*?)<\/[^>]+>/i);
  if (!geoMatch) {
    errors.push(`${rel}: 缺少 data-geo-summary 一句话结论块`);
  } else {
    const geoText = geoMatch[1].replace(/<[^>]+>/g, '').trim();
    if (!geoText.includes('核验') || !geoText.includes('但不适用于')) {
      errors.push(`${rel}: data-geo-summary 格式不符合公式要求`);
    }
  }

  const internalLinks = [...mainHtml.matchAll(/<a\b[^>]*href=["'](\/[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)];
  if (internalLinks.length < 3) errors.push(`${rel}: 站内内链不足 3 条`);

  const trailing = site.trailingSlash !== false;
  const canonical = (html.match(/<link\s+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1] || '';
  if (trailing && !canonical.endsWith('/')) errors.push(`${rel}: canonical 未带尾斜杠`);
  for (const l of internalLinks) {
    const href = l[1].split('#')[0];
    if (href !== '/' && trailing && !href.endsWith('/')) {
      errors.push(`${rel}: 站内链接 ${l[1]} 未带尾斜杠`);
    }
  }

  for (const ext of mainHtml.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)) {
    try {
      const host = new URL(ext[1]).hostname;
      if (!officialDomains.has(host)) {
        errors.push(`${rel}: 外链域名 ${host} 不在 clients.json officialDomain 白名单内`);
      }
    } catch {
      errors.push(`${rel}: 非法外链 ${ext[1]}`);
    }
  }

  if (!/"@type"\s*:\s*"TechArticle"/i.test(html)) {
    errors.push(`${rel}: JSON-LD 缺少 TechArticle`);
  }

  const tutMeta = tutorials.find((t) => t.slug === slug);
  if (tutMeta) {
    const client = clients.find((c) => c.id === tutMeta.clientId);
    if (client && !mainHtml.includes(client.pricingType)) {
      errors.push(`${rel}: 页面未体现 clients.json 的 pricingType (${client.pricingType})`);
    }
  }

  if (/\/go\//i.test(mainHtml)) errors.push(`${rel}: 教程页严禁出现 /go/ 链接`);
  for (const bName of brandNames) {
    if (mainHtml.includes(bName)) errors.push(`${rel}: 教程页严禁出现机场品牌名 (${bName})`);
  }
}

if (errors.length) {
  console.error('[FAIL] 文章结构门禁未通过:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('[OK] 文章结构门禁通过');
