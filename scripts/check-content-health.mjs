import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/posts.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/plans.json'), 'utf8'));

const errors = [];
const warnings = [];
const now = Date.now();
const DAY_MS = 86400 * 1000;

for (const post of posts) {
  if (post.dataStatus === 'measured') {
    errors.push(`post ${post.slug}: 当前阶段锁定 measured 状态，禁止使用未实测数据`);
  }
  if (post.verifiedAt) {
    const ageDays = Math.floor((now - new Date(post.verifiedAt).getTime()) / DAY_MS);
    if (ageDays > 90) {
      warnings.push(`post ${post.slug}: 核验日期已超过 90 天 (${post.verifiedAt})，前端将提示价格可能已变动`);
    }
  }
}

for (const plan of plans) {
  if (plan.dataStatus === 'measured') {
    errors.push(`plan ${plan.brandId}/${plan.tier}: 锁定 measured 状态`);
  }
}

const tutDir = path.join(ROOT, 'dist/tutorials');
if (fs.existsSync(tutDir)) {
  const strip = (h) => {
    const m = h.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    return (m ? m[1] : h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  };
  const grams = (s) => {
    const g = new Set();
    for (let i = 0; i <= s.length - 3; i++) g.add(s.slice(i, i + 3));
    return g;
  };
  const jac = (a, b) => {
    if (!a.size || !b.size) return 0;
    let inter = 0;
    for (const x of a) if (b.has(x)) inter++;
    return inter / (a.size + b.size - inter);
  };
  const pages = [];
  for (const e of fs.readdirSync(tutDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const f = path.join(tutDir, e.name, 'index.html');
    if (fs.existsSync(f)) pages.push({ slug: e.name, g: grams(strip(fs.readFileSync(f, 'utf8'))) });
  }
  const pairs = [];
  for (let i = 0; i < pages.length; i++) {
    for (let j = i + 1; j < pages.length; j++) {
      pairs.push({ a: pages[i].slug, b: pages[j].slug, s: jac(pages[i].g, pages[j].g) });
    }
  }
  pairs.sort((x, y) => y.s - x.s);
  if (pairs.length) {
    warnings.push(
      '教程页 <main> 相似度 Top 5:\n' +
        pairs.slice(0, 5).map((p) => `  ${p.a} <-> ${p.b}: ${(p.s * 100).toFixed(2)}%`).join('\n')
    );
  }
}

if (warnings.length) console.warn('[WARN]\n' + warnings.join('\n'));
if (errors.length) {
  console.error('[FAIL] 内容健康度门禁未通过:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`[OK] SSOT 内容健康度校验通过 (${posts.length} 篇文章, ${plans.length} 条套餐)`);
