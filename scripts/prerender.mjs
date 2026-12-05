import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/site.json'), 'utf8'));
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/posts.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clients.json'), 'utf8'));
const tutorials = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/tutorials.json'), 'utf8'));

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

const routes = [
  {
    path: '/',
    title: `2026 优质机场推荐、套餐资费对比、隐藏规则核验与客户端配置指南｜${site.siteName}`,
    description: '2026 年优质机场推荐与套餐资费核验指南：系统整理月付、年付及不限时流量包真实价格、流量重置周期、并发设备口径、优惠码折后成本与 Clash Verge Rev、Shadowrocket 客户端兼容边界，提供透明选型参考、避坑核对清单与纯净技术教程入口，助你快速找到高性价比稳定方案。',
    h1: '2026 机场推荐与套餐资费核验指南',
    lastmod: '2026-12-05'
  },
  {
    path: '/recommendations/',
    title: `2026 优质机场推荐榜单：月付门槛、不限时套餐、客户端兼容与选型参考｜${site.siteName}`,
    description: '2026 年机场推荐榜单：按月付最低门槛、不限时流量单价、主流客户端兼容性、流量重置机制与公开条款透明度整理，全面覆盖轻度备用、流媒体访问、AI 工具与日常办公等不同使用场景，明确标注每家服务商的资料核验日期、优惠码折后真实成本、并发设备限制与适用边界，不含任何主观虚构测速或商业充钱篡改排序，助你高效决策。',
    h1: '2026 优质机场推荐与套餐选型参考',
    lastmod: '2026-12-05'
  },
  {
    path: '/tutorials/',
    title: `2026 代理客户端安装、订阅导入、分流规则与网络故障排查教程中心｜${site.siteName}`,
    description: '纯净中立的代理客户端配置教程中心：全面涵盖 Windows、macOS、iOS 与 Android 平台 Clash Verge Rev、Shadowrocket、Mihomo Party 安装步骤、通用订阅导入、TUN 模式开启、分流规则管理、DNS 防泄漏设置与常见连接超时排查指引，严禁商业推广干扰。',
    h1: '代理客户端安装与订阅配置教程中心',
    lastmod: '2026-12-05'
  },
  {
    path: '/tools/',
    title: `2026 套餐预算匹配器、品牌横向对比、客户端兼容与官方工具导航中心｜${site.siteName}`,
    description: '实用网络服务决策工具导航中心：提供按月预算与流量需求匹配的套餐筛选、品牌资费与条款横向对比表、官方客户端 GitHub Release 下载聚合、开源分流规则库直达，以及 Speedtest、DNSLeakTest、BrowserLeaks 等权威网络诊断工具入口，助力高效排查与选型。',
    h1: '套餐预算匹配与品牌横向对比工具',
    lastmod: '2026-12-05'
  },
  {
    path: '/changelog/',
    title: `2026 网络服务套餐价格调整、优惠码变动与条款变更日志动态档案｜${site.siteName}`,
    description: '持续追踪各网络代理服务商套餐涨价、下架、流量重置规则调整、并发设备限制变动、节点倍率修改与优惠码失效更新记录，为无第一手测试场景提供带明确核验日期的可追溯历史变更档案、行业动态观察、公开社区口碑变化、客户端兼容变动与风险预警参考，帮助用户及时掌握规则变化并避免踩坑，所有记录均标注来源与日期。',
    h1: '服务套餐价格与条款变更日志动态',
    lastmod: '2026-12-05'
  },
  {
    path: '/about/',
    title: `关于爱机场：站点定位、公开资费核验原则、编辑独立性与联盟披露说明｜${site.siteName}`,
    description: '了解爱机场的独立站点定位、公开资费与服务条款核验方法论、编辑独立性原则、数据状态标注规范、历史变更追踪机制、客户端兼容整理标准以及联盟推广链接披露说明，本站所有内容均基于可查证的公开资料、服务商后台规则与官方客户端文档整理，明确区分编辑分析内容与商业推广关系，不提供主观虚构数据。',
    h1: '关于爱机场与核验方法论说明',
    lastmod: '2026-12-05'
  },
  {
    path: '/methodology/',
    title: `公开资费与条款核验方法论、数据状态口径、更新机制与客观免责声明指南｜${site.siteName}`,
    description: '爱机场公开资费与条款核验方法论：详细说明套餐价格、优惠码折后成本、流量重置周期、并发设备口径、倍率折算与客户端兼容性的核验流程及数据状态标注规则，所有公开资料均标注核验日期并定期复核，同时明确声明本站不提供主观速度、延迟或稳定性测试，最终价格与服务条款请以服务商官方后台实时显示为准。',
    h1: '公开资费与条款核验方法论',
    lastmod: '2026-12-05'
  },
  {
    path: '/disclosure/',
    title: `爱机场联盟推广链接披露、佣金机制、跳转隔离与编辑独立性完整声明指南｜${site.siteName}`,
    description: '爱机场联盟披露与编辑独立性声明：清晰说明站内推广链接的佣金机制、sponsored 与 nofollow 属性规范、/go/ 服务端 302 跳转隔离机制，以及商业推广内容与纯净中立技术教程完全分离的编辑准则，绝不冒充服务商官方或擅自承诺退款、隐私安全与服务质量，所有商业关系均透明披露。',
    h1: '联盟推广披露与编辑独立性声明',
    lastmod: '2026-12-05'
  },
  {
    path: '/sitemap/',
    title: `爱机场全站内容索引、核心栏目导航、文章归档与 HTML 站点地图目录｜${site.siteName}`,
    description: '爱机场 HTML 站点地图：完整汇总全站核心栏目、机场资费与隐藏规则解析文章、纯净中立客户端配置教程、预算匹配与对比工具导航、历史价格与条款变更日志动态、公开资费核验方法论、编辑独立性说明以及联盟披露页面入口，方便用户快速检索与搜索引擎高效抓取索引，确保全站零孤岛页面与清晰内链。',
    h1: '全站内容索引与 HTML 站点地图',
    lastmod: '2026-12-05'
  }
];

for (const post of posts.filter((p) => p.publishStatus === 'published')) {
  routes.push({
    path: `/posts/${post.slug}/`,
    title: post.title,
    description: post.description,
    h1: post.title.split('｜')[0],
    lastmod: post.dateModified.slice(0, 10)
  });
}

for (const tut of tutorials.filter((t) => t.publishStatus === 'published')) {
  const c = clients.find((x) => x.id === tut.clientId) || clients[0];
  const typeLabel = c.category === 'tool' ? '诊断工具' : '客户端';
  const geoSummary = `${c.name}（${c.verifiedAt}核验）是一款适用于${c.platform.join('/')}的${c.pricingType}${typeLabel}，支持${c.supportedFormats.join('、')}，但不适用于${c.notSuitableFor}。`;
  const stepsHtml = (tut.steps || []).map((s, idx) => `<h3 id="step-${idx + 1}">步骤 ${idx + 1}</h3><p>${s}</p>`).join('');
  const issuesHtml = (tut.issues || []).map((it) => `<h3 id="${it.id}">${it.title}</h3><p>${it.detail}（<a href="${it.sourceUrl}" target="_blank" rel="noopener noreferrer">参考官方文档</a>）</p>`).join('');
  const faqsHtml = (tut.faqs || []).map((fq) => `<h3 id="${fq.id}">${fq.question}</h3><p>${fq.answer} <a href="${fq.anchor}">查看排查步骤</a></p>`).join('');
  const relatedHtml = (tut.relatedSlugs || []).map((s) => {
    const rt = tutorials.find((x) => x.slug === s);
    return rt ? `<a href="/tutorials/${rt.slug}/">${rt.name}</a>` : '';
  }).join(' ');
  const mainHtml = `<main>
    <h1>${tut.title.split('｜')[0]}</h1>
    <p data-geo-summary>${geoSummary}</p>
    <p>核验日期：${c.verifiedAt}（状态：${c.dataStatus}）· <a href="${c.officialUrl}" target="_blank" rel="noopener noreferrer">${tut.officialLabel || '官方入口'}</a></p>
    <h2 id="what-is-it">1. ${c.name} 是什么与适用场景</h2>
    <p>${tut.overview || tut.description}</p>
    <h2 id="platform-support">2. 2026 年支持平台与协议兼容对照表</h2>
    <table><thead><tr><th>项目</th><th>核验说明</th></tr></thead><tbody>
      <tr><td>适用平台</td><td>${c.platform.join(' / ')}</td></tr>
      <tr><td>支持格式</td><td>${c.supportedFormats.join(' / ')}</td></tr>
      <tr><td>付费方式</td><td>${c.pricingType}（${c.pricingNote}）</td></tr>
    </tbody></table>
    <h2 id="usage-steps">3. 安装与配置操作步骤</h2>
    ${stepsHtml}
    <h2 id="common-issues">4. 常见连接超时与配置失败排查</h2>
    ${issuesHtml}
    <h2 id="faq-section">5. 高频常见问题 FAQ</h2>
    ${faqsHtml}
    <h2 id="related-reading">6. 相关教程与工具推荐</h2>
    <p><a href="/recommendations/">机场推荐</a> <a href="/tutorials/">客户端教程</a> <a href="/tools/">工具导航</a> ${relatedHtml}</p>
  </main>`;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: tut.title.split('｜')[0],
    datePublished: tut.datePublished,
    dateModified: tut.dateModified
  });
  routes.push({
    path: `/tutorials/${tut.slug}/`,
    title: tut.title,
    description: tut.description,
    h1: tut.title.split('｜')[0],
    lastmod: tut.dateModified.slice(0, 10),
    customMainHtml: mainHtml,
    jsonLd
  });
}

const sitemapUrls = [];
for (const r of routes) {
  const canonical = `${site.domain}${r.path}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${r.title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${r.description}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${canonical}" />`)
    .replace('<div id="root"></div>', `<div id="root">${r.customMainHtml || `<main><h1>${r.h1}</h1><p>${r.description}</p></main>`}</div>`);
  if (r.jsonLd) {
    html = html.replace('</head>', `  <script type="application/ld+json">${r.jsonLd}</script>\n  </head>`);
  }

  const outFile = r.path === '/'
    ? path.join(DIST_DIR, 'index.html')
    : path.join(DIST_DIR, r.path.replace(/^\/|\/$/g, ''), 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
  sitemapUrls.push({ loc: canonical, lastmod: r.lastmod });
}

const notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/i, `<title>404 页面未找到｜${site.siteName}</title>`)
  .replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n  </head>')
  .replace('<div id="root"></div>', '<div id="root"><main><h1>404 页面未找到</h1></main></div>');
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`[OK] Prerendered ${routes.length} routes + 404.html + sitemap.xml`);
