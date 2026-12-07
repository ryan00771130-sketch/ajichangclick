import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail, Menu, Search, X } from 'lucide-react';
import site from './data/site.json';
import authors from './data/authors.json';
import { 首页 } from './页面/首页';
import { 机场推荐 } from './页面/机场推荐';
import { 客户端教程列表 } from './页面/客户端教程列表';
import { 工具导航 } from './页面/工具导航';
import { 动态 } from './页面/动态';
import { 关于 } from './页面/关于';
import { 公共页面 } from './页面/公共页面';
import { 机场详情页 } from './页面/机场详情页';
import { 教程详情页 } from './页面/教程详情页';
import { 排行榜 } from './页面/排行榜';
import { 品牌库 } from './页面/品牌库';
import { 对比中心 } from './页面/对比中心';
import { 场景专题 } from './页面/场景专题';
import { 长尾频道, CHANNELS } from './页面/长尾频道';
import { ENRICHED_BRANDS, TOPIC_DEFINITIONS } from './lib/seoMatrix';

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : `${clean}/`;
}

export function App({ initialPath = '/' }: { initialPath?: string }) {
  const currentPath = normalizePath(
    typeof window !== 'undefined' ? window.location.pathname : initialPath
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [platformFilter, setPlatformFilter] = useState<string>('全部');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const isPostDetail = currentPath.startsWith('/posts/') || (currentPath.startsWith('/reviews/') && currentPath !== '/reviews/');
  const isTutorialDetail = currentPath.startsWith('/tutorials/') && currentPath !== '/tutorials/';
  const isComparePair = currentPath.startsWith('/compare/') && currentPath !== '/compare/';
  const isTopicDetail = currentPath.startsWith('/recommend/') && currentPath !== '/recommend/';
  const isRecommendations = currentPath === '/recommendations/';
  const isArticleDetail = isPostDetail || isTutorialDetail || isRecommendations;

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-6">
          <a href="/" className="font-semibold tracking-tight text-neutral-950 whitespace-nowrap">
            {site.siteName}
          </a>
          <nav aria-label="主导航" className="hidden lg:flex items-center gap-6 text-sm text-neutral-600">
            {[
              { label: '机场推荐', href: '/' },
              { label: '排行榜', href: '/ranking/' },
              { label: '机场评测', href: '/reviews/' },
              { label: '机场对比', href: '/compare/' },
              { label: '分类推荐', href: '/recommend/' },
              { label: '客户端教程', href: '/tutorials/' },
              { label: '工具与排错', href: '/tools/' },
            ].map((item) => {
              const active = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap transition-colors duration-200 ease-out ${
                    active ? 'text-neutral-950 font-medium' : 'hover:text-neutral-950'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <a href="/tools/" aria-label="全站检索" className="p-1.5 text-neutral-600 hover:text-neutral-950 transition-colors duration-200">
              <Search className="w-4 h-4" strokeWidth={1.25} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="切换导航菜单"
              className="lg:hidden p-1.5 text-neutral-600 hover:text-neutral-950"
            >
              {mobileOpen ? <X className="w-4 h-4" strokeWidth={1.25} /> : <Menu className="w-4 h-4" strokeWidth={1.25} />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="lg:hidden border-t border-neutral-200 bg-white px-6 py-3 flex flex-col gap-2 text-sm">
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} className="py-1.5 text-neutral-700 hover:text-neutral-950">
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className={isArticleDetail ? 'lg:col-span-9 space-y-10' : currentPath === '/about/' ? 'lg:col-span-8 space-y-10' : 'lg:col-span-12 space-y-12'}>
          {currentPath === '/' && <首页 copiedCode={copiedCode} onCopy={handleCopy} />}
          {currentPath === '/recommendations/' && <机场推荐 />}
          {currentPath === '/ranking/' && <排行榜 mode="ranking" copiedCode={copiedCode} onCopy={handleCopy} />}
          {currentPath === '/tier-list/' && <排行榜 mode="tier-list" copiedCode={copiedCode} onCopy={handleCopy} />}
          {currentPath === '/providers/' && <品牌库 mode="providers" />}
          {currentPath === '/reviews/' && <品牌库 mode="reviews" copiedCode={copiedCode} onCopy={handleCopy} />}
          {currentPath === '/database/' && <品牌库 mode="database" />}
          {currentPath === '/methodology/' && <品牌库 mode="methodology" />}
          {currentPath === '/compare/' && <对比中心 />}
          {isComparePair && <对比中心 pairSlug={currentPath.replace(/^\/compare\/|\/$/g, '')} />}
          {currentPath === '/recommend/' && <场景专题 copiedCode={copiedCode} onCopy={handleCopy} />}
          {isTopicDetail && <场景专题 topicSlug={currentPath.replace(/^\/recommend\/|\/$/g, '')} copiedCode={copiedCode} onCopy={handleCopy} />}
          {(['guides', 'wiki', 'network', 'ai', 'issues'] as const).map((ch) => {
            if (currentPath === `/${ch}/`) {
              return <长尾频道 key={ch} channelKey={ch} copiedCode={copiedCode} onCopy={handleCopy} />;
            }
            if (currentPath.startsWith(`/${ch}/`)) {
              return (
                <长尾频道
                  key={ch}
                  channelKey={ch}
                  slug={currentPath.replace(new RegExp(`^/${ch}/|/$`, 'g'), '')}
                  copiedCode={copiedCode}
                  onCopy={handleCopy}
                />
              );
            }
            return null;
          })}
          {currentPath === '/tutorials/' && <客户端教程列表 platformFilter={platformFilter} onFilterChange={setPlatformFilter} />}
          {currentPath === '/tools/' && <工具导航 />}
          {currentPath === '/changelog/' && <动态 />}
          {currentPath === '/about/' && <关于 />}
          {(currentPath === '/disclosure/' || currentPath === '/sitemap/') && <公共页面 currentPath={currentPath} />}
          {isPostDetail && <机场详情页 slug={currentPath.replace(/^\/(?:posts|reviews)\/|\/$/g, '')} copiedCode={copiedCode} onCopy={handleCopy} />}
          {isTutorialDetail && <教程详情页 slug={currentPath.replace(/^\/tutorials\/|\/$/g, '')} />}
        </div>

        {currentPath === '/about/' && (
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-neutral-200 p-7 rounded-sm space-y-5 bg-neutral-50/40">
              <div className="space-y-1.5">
                <div className="text-lg font-semibold text-neutral-950">{authors[0].name}</div>
                <div className="text-sm text-neutral-500">{authors[0].role}</div>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">{authors[0].bio}</p>
              <div className="pt-4 border-t border-neutral-200 text-sm text-neutral-600 flex items-center gap-2">
                <Mail className="w-4 h-4 text-neutral-500 shrink-0" strokeWidth={1.25} />
                <span className="font-mono text-neutral-900">{site.contact}</span>
              </div>
            </div>
            <div className="border border-neutral-200 p-5 rounded-sm space-y-3">
              <div className="text-sm font-medium text-neutral-950">热门精选</div>
              <ul className="divide-y divide-neutral-100 text-xs">
                <li><a href="/tutorials/shadowrocket-ios-setup-guide/" className="py-2 block text-neutral-700 hover:text-neutral-950 hover:underline">2026 免费美区 Apple ID 与小火箭下载指南</a></li>
                <li><a href="/recommendations/" className="py-2 block text-neutral-700 hover:text-neutral-950 hover:underline">2026 每日更新免费节点订阅与备用入口</a></li>
                <li><a href="/tutorials/shadowrocket-ios-setup-guide/" className="py-2 block text-neutral-700 hover:text-neutral-950 hover:underline">2026 Shadowrocket iOS 安装与订阅导入</a></li>
                <li><a href="/tutorials/clash-verge-rev-setup-guide/" className="py-2 block text-neutral-700 hover:text-neutral-950 hover:underline">2026 Clash Verge Rev 安装与 TUN 模式教程</a></li>
              </ul>
            </div>
          </aside>
        )}

        {isArticleDetail && (
          <aside className="lg:col-span-3 lg:pl-4">
            <div className="sticky top-20 border-l border-neutral-200 pl-4 space-y-2.5 text-xs">
              <div className="font-medium text-neutral-950">此页内容</div>
              {isRecommendations ? (
                <ul className="space-y-1.5 text-neutral-500">
                  <li><a href="#quick-compare" className="hover:text-neutral-950 block font-medium text-neutral-700">1. 2026 机场推荐对比</a></li>
                  <li><a href="#why-selected" className="hover:text-neutral-950 block font-medium text-neutral-700">2. 为什么精选这 6 款</a></li>
                  <li className="pl-3"><a href="#scenario-candidates" className="hover:text-neutral-950 block">场景扩展与专项说明</a></li>
                  <li><a href="#how-to-choose" className="hover:text-neutral-950 block font-medium text-neutral-700">3. 机场推荐怎么选</a></li>
                  <li className="pl-3"><a href="#filter-by-client" className="hover:text-neutral-950 block">先按客户端筛选</a></li>
                  <li className="pl-3"><a href="#filter-by-scene" className="hover:text-neutral-950 block">再按使用场景选择</a></li>
                  <li className="pl-3"><a href="#filter-by-risk" className="hover:text-neutral-950 block">价格、试用与风险</a></li>
                  <li className="pl-3"><a href="#checkout-checklist" className="hover:text-neutral-950 block">付款与试用检查清单</a></li>
                  <li><a href="#brand-details" className="hover:text-neutral-950 block font-medium text-neutral-700">4. 精选机场逐项说明</a></li>
                  <li className="pl-3"><a href="#brand-shenxing" className="hover:text-neutral-950 block">神行加速</a></li>
                  <li className="pl-3"><a href="#brand-dalaoyun" className="hover:text-neutral-950 block">大佬云</a></li>
                  <li className="pl-3"><a href="#brand-liulianyun" className="hover:text-neutral-950 block">榴莲云</a></li>
                  <li className="pl-3"><a href="#brand-yunjiexian" className="hover:text-neutral-950 block">云界线</a></li>
                  <li className="pl-3"><a href="#brand-shandianshu" className="hover:text-neutral-950 block">闪电鼠</a></li>
                  <li className="pl-3"><a href="#brand-huanqiuti" className="hover:text-neutral-950 block">环球梯</a></li>
                  <li><a href="#rec-faq" className="hover:text-neutral-950 block font-medium text-neutral-700">5. 机场推荐常见问题</a></li>
                </ul>
              ) : (
                <ul className="space-y-2 text-neutral-500">
                  <li><a href="#what-is-it" className="hover:text-neutral-950 block">1. 是什么与适用场景</a></li>
                  <li><a href="#platform-support" className="hover:text-neutral-950 block">2. 平台与协议兼容</a></li>
                  <li><a href="#usage-steps" className="hover:text-neutral-950 block">3. 安装与配置步骤</a></li>
                  <li><a href="#common-issues" className="hover:text-neutral-950 block">4. 常见故障排查</a></li>
                  <li><a href="#faq-section" className="hover:text-neutral-950 block">5. 高频常见问题 FAQ</a></li>
                  <li><a href="#related-reading" className="hover:text-neutral-950 block">6. 相关教程与工具</a></li>
                </ul>
              )}
            </div>
          </aside>
        )}
      </main>

      <footer className="border-t border-neutral-200 bg-neutral-50/50 py-12 text-xs text-neutral-500">
        <div className="max-w-5xl mx-auto px-6 space-y-10">
          <div className="space-y-2 border-b border-neutral-200 pb-6">
            <div className="text-neutral-950 font-semibold text-sm">{site.siteName}</div>
            <p className="leading-relaxed max-w-2xl">
              只整理公开资费与技术参数，不编造测速截图，不销售任何网络服务。收录 {ENRICHED_BRANDS.length} 家品牌、{TOPIC_DEFINITIONS.length} 个场景专题与多篇教程排错指南。
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-2">
              <div className="text-neutral-950 font-medium">分类推荐（{TOPIC_DEFINITIONS.length}）</div>
              <ul className="space-y-1.5">
                {TOPIC_DEFINITIONS.map((t) => (
                  <li key={t.slug}>
                    <a href={`/recommend/${t.slug}/`} className="hover:text-neutral-900">{t.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-neutral-950 font-medium">品牌评测（{ENRICHED_BRANDS.length}）</div>
              <ul className="space-y-1.5">
                {ENRICHED_BRANDS.map((b) => (
                  <li key={b.id}>
                    <a href={`/reviews/${b.slug}/`} className="hover:text-neutral-900">{b.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-neutral-950 font-medium">教程、AI 与排错</div>
              <ul className="space-y-1.5">
                {(['guides', 'wiki', 'network', 'ai', 'issues'] as const).flatMap((chKey) =>
                  CHANNELS[chKey].items.map((item) => (
                    <li key={`${chKey}-${item.slug}`}>
                      <a href={`/${chKey}/${item.slug}/`} className="hover:text-neutral-900">{item.title.split('：')[0]}</a>
                    </li>
                  ))
                )}
                <li><a href="/tutorials/" className="hover:text-neutral-900 font-medium">全部客户端教程 →</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-neutral-950 font-medium">榜单、数据与信任</div>
              <ul className="space-y-1.5">
                <li><a href="/ranking/" className="hover:text-neutral-900">机场排行榜</a></li>
                <li><a href="/tier-list/" className="hover:text-neutral-900">机场天梯榜</a></li>
                <li><a href="/compare/" className="hover:text-neutral-900">机场对比表</a></li>
                <li><a href="/providers/" className="hover:text-neutral-900">机场品牌库</a></li>
                <li><a href="/database/" className="hover:text-neutral-900">机场数据报告</a></li>
                <li><a href="/methodology/" className="hover:text-neutral-900">评分方法与来源</a></li>
                <li><a href="/disclosure/" className="hover:text-neutral-900">联盟与中立披露</a></li>
                <li><a href="/changelog/" className="hover:text-neutral-900">变更日志</a></li>
                <li><a href="/about/" className="hover:text-neutral-900">关于本站</a></li>
                <li><a href="/sitemap/" className="hover:text-neutral-900">站点地图</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-4 flex flex-wrap justify-between gap-2 text-[11px] text-neutral-400">
            <span>© 2026-2027 {site.siteName}</span>
            <span>本站不销售任何网络服务，仅提供公开参数整理</span>
          </div>
        </div>
      </footer>

      {scrollProgress > 2 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="返回顶部"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 bg-white border border-neutral-200 rounded-full flex items-center justify-center shadow-xs hover:border-neutral-400 transition-colors duration-200"
        >
          <svg className="w-10 h-10 -rotate-90 absolute inset-0" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="none" stroke="#E5E5E5" strokeWidth="1.5" />
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="#171717"
              strokeWidth="1.5"
              strokeDasharray={113.1}
              strokeDashoffset={113.1 - (113.1 * scrollProgress) / 100}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="w-4 h-4 text-neutral-900 relative z-10" strokeWidth={1.25} />
        </button>
      )}
    </div>
  );
}
