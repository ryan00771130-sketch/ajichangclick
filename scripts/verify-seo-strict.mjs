import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/site.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clients.json'), 'utf8'));
const tutorials = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tutorials.json'), 'utf8'));

if (!fs.existsSync(DIST_DIR)) {
  console.log('[SKIP] dist/ 尚未构建，跳过 HTML SEO 严格校验。');
  process.exit(0);
}

const STRICT_FORBIDDEN = ['评测', '实测', '亲测', '晚高峰', '测速排行', '节点测速', '测速榜', '最快', '最稳'];
const EXEMPT_PREFIXES = ['about/', 'methodology/', 'corrections/'];
const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const goDir = path.join(DIST_DIR, 'go');
if (fs.existsSync(goDir)) {
  errors.push('dist/go/ 存在 HTML 产物，/go/* 必须由 _redirects 302/307 处理');
}

const htmlFiles = walkHtml(DIST_DIR);
for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';
  const isHome = rel === 'index.html';

  if (is404) {
    if (!/<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
      errors.push(`${rel}: 404.html 缺少 noindex`);
    }
    continue;
  }

  if (!/<html[^>]*lang=["']zh-CN["']/i.test(html)) {
    errors.push(`${rel}: 缺少 <html lang="zh-CN">`);
  }

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) errors.push(`${rel}: <h1> 数量为 ${h1Count}（必须为 1）`);

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (title.length < 36 || title.length > 70) {
    errors.push(`${rel}: Title 长度 ${title.length} 超出硬底线 (36–70)`);
  }
  if (titles.has(title)) errors.push(`${rel}: Title 与 ${titles.get(title)} 重复`);
  else titles.set(title, rel);

  const descMatch = html.match(/<meta\s+name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (desc.length < 140) errors.push(`${rel}: Description 长度 ${desc.length} (< 140)`);
  if (!isHome && desc === site.defaultDescription) {
    errors.push(`${rel}: 非首页禁止回落使用站点默认 Description`);
  }
  if (descriptions.has(desc)) errors.push(`${rel}: Description 与 ${descriptions.get(desc)} 重复`);
  else descriptions.set(desc, rel);

  if (!/<link\s+rel=["']canonical["'][^>]*href=["']https?:\/\//i.test(html)) {
    errors.push(`${rel}: 缺少绝对路径 canonical`);
  }

  if (!EXEMPT_PREFIXES.some((p) => rel.startsWith(p))) {
    for (const word of STRICT_FORBIDDEN) {
      if (title.includes(word) || desc.includes(word) || rel.includes('review')) {
        errors.push(`${rel}: 检测到禁用词/命名 (${word})`);
      }
    }
    if (title.includes('测速') || desc.includes('测速')) {
      const slug = rel.replace(/^tutorials\/|\/index\.html$/g, '');
      const tut = tutorials.find((t) => t.slug === slug);
      const client = tut ? clients.find((c) => c.id === tut.clientId) : null;
      if (!rel.startsWith('tutorials/') || !client || client.category !== 'tool') {
        warnings.push(`${rel}: 非诊断工具教程出现“测速”字样`);
      }
    }
  }
}

if (warnings.length) console.warn('[WARN]\n' + warnings.join('\n'));
if (errors.length) {
  console.error('[FAIL] SEO 门禁未通过:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`[OK] SEO 门禁通过，共校验 ${htmlFiles.length} 个 HTML 文件`);
