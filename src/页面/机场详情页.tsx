import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import site from '../data/site.json';
import brands from '../data/brands.json';
import plans from '../data/plans.json';
import posts from '../data/posts.json';

interface Props {
  slug: string;
  copiedCode: string | null;
  onCopy: (code: string) => void;
}

export function 机场详情页({ slug, copiedCode, onCopy }: Props) {
  const publishedPosts = posts.filter((p) => p.publishStatus === 'published');
  const post = publishedPosts.find((p) => p.slug === slug) ?? publishedPosts[0];
  const brand = brands.find((b) => b.id === post.brandId) ?? brands[0];
  const brandPlans = plans.filter((p) => p.brandId === brand.id);
  const peers = brands.filter((b) => b.publishStatus === 'published' && b.id !== brand.id).slice(0, 3);

  return (
    <>
      <nav aria-label="面包屑导航" className="text-xs text-neutral-500 flex items-center gap-1.5">
        <a href="/" className="hover:text-neutral-900">主页</a>
        <span>/</span>
        <a href="/recommendations/" className="hover:text-neutral-900">机场推荐</a>
        <span>/</span>
        <span className="text-neutral-900 truncate">{brand.name}</span>
      </nav>

      <section id="what-is-it" className="space-y-4 border-b border-neutral-200 pb-8">
        <p className="text-xs text-neutral-500">资料核验更新于 {brand.verifiedAt} · 仅核验公开资费与条款</p>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 leading-snug">
          {post.title.split('｜')[0]}
        </h1>
        <p data-geo-summary className="text-neutral-700 leading-relaxed bg-neutral-50 border border-neutral-200 p-4 rounded-sm text-sm">
          {brand.summary}
        </p>
        <div className="border border-neutral-200 bg-neutral-50/60 p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-medium text-neutral-950">{brand.name} · {brand.couponNote}</div>
            <div className="text-xs text-neutral-500">{site.disclosureText}</div>
          </div>
          <div className="flex items-center gap-2">
            {brand.couponCode && (
              <button
                type="button"
                onClick={() => onCopy(brand.couponCode)}
                className="px-3 py-1.5 text-xs border border-neutral-300 bg-white hover:bg-neutral-100 rounded-sm flex items-center gap-1.5 transition-colors duration-200"
              >
                {copiedCode === brand.couponCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.25} />
                    <span>已复制 {brand.couponCode}</span>
                  </>
                ) : (
                  <span>优惠码: {brand.couponCode}</span>
                )}
              </button>
            )}
            <a
              href={`/go/${brand.goSlug}`}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="px-3 py-1.5 text-xs bg-neutral-950 text-white hover:bg-neutral-800 rounded-sm flex items-center gap-1 transition-colors duration-200"
            >
              <span>前往官网</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </a>
          </div>
        </div>
      </section>

      <section id="platform-support" className="space-y-4">
        <h2 id="pricing-table-2026" className="text-lg font-semibold text-neutral-950">
          2. {brand.name} 2026 年套餐资费与隐藏规则核验表
        </h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-2.5 px-3 font-medium">套餐档位</th>
                <th className="py-2.5 px-3 font-medium">流量额度</th>
                <th className="py-2.5 px-3 font-medium">标称原价</th>
                <th className="py-2.5 px-3 font-medium">折后参考</th>
                <th className="py-2.5 px-3 font-medium">重置与说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {brandPlans.map((p) => (
                <tr key={`${p.brandId}-${p.tier}`} className="hover:bg-neutral-50/50">
                  <td className="py-2.5 px-3 font-medium text-neutral-900">{p.tier}</td>
                  <td className="py-2.5 px-3 text-neutral-700">{p.monthlyTrafficGb} GB</td>
                  <td className="py-2.5 px-3 text-neutral-600">¥{p.listPriceCny}</td>
                  <td className="py-2.5 px-3 text-neutral-900">¥{p.finalPriceCny}</td>
                  <td className="py-2.5 px-3 text-neutral-600">{p.resetRule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="usage-steps" className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-950">3. 全端客户端配置与识别码指引</h2>
        <p className="text-sm text-neutral-700 leading-relaxed">
          {brand.name} 支持主流通用订阅格式{brand.iosId ? `，专属 iOS 识别码为 ${brand.iosId}` : ''}。建议搭配{' '}
          <a href="/tutorials/clash-verge-rev-setup-guide/" className="underline underline-offset-4 text-neutral-950">Clash Verge Rev 桌面端教程</a> 或{' '}
          <a href="/tutorials/shadowrocket-ios-setup-guide/" className="underline underline-offset-4 text-neutral-950">Shadowrocket iOS 教程</a> 完成导入。
        </p>
      </section>

      <section id="common-issues" className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-950">4. 同档位服务横向对比</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-2 px-3 font-medium">服务名称</th>
                <th className="py-2 px-3 font-medium">优惠码</th>
                <th className="py-2 px-3 font-medium">iOS 识别码</th>
                <th className="py-2 px-3 font-medium">核验日期</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {peers.map((peer) => (
                <tr key={peer.id}>
                  <td className="py-2 px-3 font-medium text-neutral-950">{peer.name}</td>
                  <td className="py-2 px-3">{peer.couponCode}（{peer.couponNote}）</td>
                  <td className="py-2 px-3">{peer.iosId || '待核验'}</td>
                  <td className="py-2 px-3">{peer.verifiedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq-section" className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-950">5. 客观局限性与试错建议</h2>
        <p className="text-sm text-neutral-700 leading-relaxed">
          本站不做主观测速与稳定性跑分，所有价格与规则以 {brand.name} 官网实时显示为准。新用户建议先选择最小月付套餐或按量包自测本地运营商兼容性。
        </p>
      </section>

      <section id="related-reading" className="space-y-3 pt-2">
        <h2 className="text-lg font-semibold text-neutral-950">6. 相关推荐与教程内链</h2>
        <div className="flex flex-wrap gap-3 text-xs">
          <a href="/recommendations/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">返回机场推荐对比</a>
          <a href="/tutorials/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">客户端配置教程</a>
          <a href="/tools/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">测速与纯净度工具</a>
        </div>
      </section>
    </>
  );
}
