import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ENRICHED_BRANDS, TOP_PICK } from '../lib/seoMatrix';
import { TopRecommendedCard, DisclosureBanner, ConversionHook } from '../components/PageChrome';

export function 排行榜({
  mode = 'ranking',
  copiedCode,
  onCopy,
}: {
  mode?: 'ranking' | 'tier-list';
  copiedCode: string | null;
  onCopy: (code: string) => void;
}) {
  const byIndex = [...ENRICHED_BRANDS].sort((a, b) => b.indexScore - a.indexScore);
  const byPrice = [...ENRICHED_BRANDS].sort((a, b) => a.minMonthlyPrice - b.minMonthlyPrice);
  const byPerGb = [...ENRICHED_BRANDS].sort((a, b) => a.minPerGb - b.minPerGb);
  const tier1 = byIndex.filter((b) => b.tier === 1);
  const tier2 = byIndex.filter((b) => b.tier === 2);
  const tier3 = byIndex.filter((b) => b.tier === 3);

  return (
    <div className="space-y-12 max-w-4xl">
      <header className="space-y-4 border-b border-neutral-200 pb-8">
        <div className="text-xs text-neutral-500">
          <a href="/" className="hover:underline">首页</a> / {mode === 'tier-list' ? '机场天梯榜' : '机场排行榜'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
          {mode === 'tier-list'
            ? `机场天梯榜 2027：${ENRICHED_BRANDS.length} 家品牌按风险与参数分梯队`
            : `机场排行榜 2027：${ENRICHED_BRANDS.length} 家品牌参数指数与价格对比`}
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          所有排名均基于公开套餐、线路规格与计费规则按固定公式计算，不设“测速榜”（测速结果受运营商、地区与晚高峰时段影响，单次样本不可横向比较）。
        </p>
      </header>

      <TopRecommendedCard copiedCode={copiedCode} onCopy={onCopy} />

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">参数指数总榜（{byIndex.length} 家）</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-3 px-4">排名</th>
                <th className="py-3 px-4">品牌</th>
                <th className="py-3 px-4">参数指数</th>
                <th className="py-3 px-4">风险等级</th>
                <th className="py-3 px-4">最低月付</th>
                <th className="py-3 px-4">最低单价/GB</th>
                <th className="py-3 px-4">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {byIndex.map((b, i) => (
                <tr key={b.id} className={b.id === TOP_PICK.id ? 'bg-neutral-50/80' : ''}>
                  <td className="py-3 px-4 font-medium">#{i + 1}</td>
                  <td className="py-3 px-4">
                    <a href={`/reviews/${b.slug}/`} className="font-medium text-neutral-950 hover:underline">
                      {b.name}
                    </a>
                    {b.id === TOP_PICK.id && (
                      <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-neutral-950 text-white rounded-sm">首推</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-semibold">{b.indexScore} / 100</td>
                  <td className="py-3 px-4">
                    {b.riskLevel === 'low' ? '低风险' : b.riskLevel === 'medium' ? '中风险' : '高风险'}
                  </td>
                  <td className="py-3 px-4">¥{b.minMonthlyPrice}</td>
                  <td className="py-3 px-4">¥{b.minPerGb.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <a
                      href={`/go/${b.goSlug}/`}
                      rel="sponsored nofollow noopener"
                      target="_blank"
                      className="inline-flex items-center gap-1 text-neutral-950 hover:underline"
                    >
                      官网 <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">分梯队一览</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="border border-neutral-200 rounded-sm p-4 space-y-2">
            <div className="font-semibold text-neutral-950">第一梯队 · 低风险（{tier1.length} 家）</div>
            <p className="text-neutral-500">资料相对完整、专线规格明确，适合作为主力。</p>
            <ul className="space-y-1 pt-1">
              {tier1.map((b) => (
                <li key={b.id}>
                  <a href={`/reviews/${b.slug}/`} className="hover:underline text-neutral-800">{b.name}</a>（{b.indexScore}分）
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-neutral-200 rounded-sm p-4 space-y-2">
            <div className="font-semibold text-neutral-950">第二梯队 · 中风险（{tier2.length} 家）</div>
            <p className="text-neutral-500">部分参数未公开或仅单一来源，建议先月付观察。</p>
            <ul className="space-y-1 pt-1">
              {tier2.map((b) => (
                <li key={b.id}>
                  <a href={`/reviews/${b.slug}/`} className="hover:underline text-neutral-800">{b.name}</a>（{b.indexScore}分）
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-neutral-200 rounded-sm p-4 space-y-2">
            <div className="font-semibold text-neutral-950">第三梯队 · 高风险（{tier3.length} 家）</div>
            <p className="text-neutral-500">资料缺口较多，仅建议低成本备用。</p>
            <ul className="space-y-1 pt-1">
              {tier3.length === 0 ? <li className="text-neutral-400">暂无</li> : tier3.map((b) => (
                <li key={b.id}>
                  <a href={`/reviews/${b.slug}/`} className="hover:underline text-neutral-800">{b.name}</a>（{b.indexScore}分）
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-neutral-200 rounded-sm p-5 space-y-3">
          <h3 className="text-base font-semibold text-neutral-950">低价入门榜（按最低月付）</h3>
          <ol className="space-y-1.5 text-xs text-neutral-700">
            {byPrice.slice(0, 5).map((b, i) => (
              <li key={b.id} className="flex justify-between">
                <span>{i + 1}. <a href={`/reviews/${b.slug}/`} className="hover:underline">{b.name}</a></span>
                <span>¥{b.minMonthlyPrice}/月起</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="border border-neutral-200 rounded-sm p-5 space-y-3">
          <h3 className="text-base font-semibold text-neutral-950">流量单价榜（按最低 ¥/GB）</h3>
          <ol className="space-y-1.5 text-xs text-neutral-700">
            {byPerGb.slice(0, 5).map((b, i) => (
              <li key={b.id} className="flex justify-between">
                <span>{i + 1}. <a href={`/reviews/${b.slug}/`} className="hover:underline">{b.name}</a></span>
                <span>¥{b.minPerGb.toFixed(2)}/GB</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">
          榜首重点介绍：{TOP_PICK.name}（月付 ¥{TOP_PICK.minMonthlyPrice} 起，指数 {TOP_PICK.indexScore} 分）
        </h2>
        <div className="border border-neutral-200 rounded-sm p-5 text-xs text-neutral-700 space-y-2 leading-relaxed">
          <p>{TOP_PICK.summary}</p>
          <p>
            优惠码：<code className="px-1.5 py-0.5 bg-neutral-100 rounded-sm">{TOP_PICK.couponCode || '无'}</code>
            {TOP_PICK.couponNote ? `（${TOP_PICK.couponNote}）` : ''} ·{' '}
            <a href={`/reviews/${TOP_PICK.slug}/`} className="underline text-neutral-950">查看完整评测 →</a>
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">按场景与需求看榜单</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <a href="/recommend/stable/" className="border border-neutral-200 p-3 rounded-sm hover:bg-neutral-50">稳定主力榜 →</a>
          <a href="/recommend/value/" className="border border-neutral-200 p-3 rounded-sm hover:bg-neutral-50">高性价比榜 →</a>
          <a href="/recommend/budget/" className="border border-neutral-200 p-3 rounded-sm hover:bg-neutral-50">便宜入门榜 →</a>
          <a href="/recommend/dedicated-line/" className="border border-neutral-200 p-3 rounded-sm hover:bg-neutral-50">专线机场榜 →</a>
          <a href="/recommend/ai/" className="border border-neutral-200 p-3 rounded-sm hover:bg-neutral-50">AI 工具专用榜 →</a>
          <a href="/recommend/iphone/" className="border border-neutral-200 p-3 rounded-sm hover:bg-neutral-50">iPhone 小火箭榜 →</a>
        </div>
      </section>

      <section className="space-y-3 text-sm text-neutral-700">
        <h2 className="text-2xl font-semibold text-neutral-950">机场排行榜的排名依据与风险提示</h2>
        <p className="text-xs leading-relaxed">
          本榜依据线路规格（30 分）、运营基准（20 分）、试错成本（15 分）、流量单价（15 分）、设备与客户端（10 分）、灵活度（10 分）自动计算，详见{' '}
          <a href="/methodology/" className="underline text-neutral-950">评分方法与风险规则</a>。
        </p>
        <p className="text-xs leading-relaxed">
          <strong>排名靠前也要注意：</strong> 无论排名第几，新入手任何品牌都建议<strong>先买一个月</strong>测试晚高峰表现，确认稳定后再考虑季付或年付。
        </p>
      </section>

      <section className="space-y-3 text-sm text-neutral-700">
        <h2 className="text-2xl font-semibold text-neutral-950">怎么用这份机场排行榜</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-xs">
          <li><strong>主力首选</strong>：直接从第一梯队（低风险）且排名靠前的品牌里选，如 <a href={`/reviews/${TOP_PICK.slug}/`} className="underline">{TOP_PICK.name}</a>。</li>
          <li><strong>预算敏感</strong>：看“低价入门榜”和“流量单价榜”，挑月付 ¥25 以内的品牌。</li>
          <li><strong>备用防失联</strong>：主力之外再配一家按量付费或低价月付（<a href="/recommend/backup/" className="underline">备用机场专题</a>）。</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">机场排行榜常见问题</h2>
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
          <div className="py-4 space-y-1">
            <h3 className="font-medium text-neutral-950">机场排行榜第一名是哪家？</h3>
            <p className="text-xs text-neutral-600">
              当前综合首推与第一梯队榜首为 <a href={`/reviews/${TOP_PICK.slug}/`} className="underline">{TOP_PICK.name}</a>（参数指数 {TOP_PICK.indexScore} 分）。
            </p>
          </div>
          <div className="py-4 space-y-1">
            <h3 className="font-medium text-neutral-950">为什么没有测速排行榜？</h3>
            <p className="text-xs text-neutral-600">测速受本地宽带、地区和晚高峰时段影响极大，单次测速截图不具备横向可比性。</p>
          </div>
          <div className="py-4 space-y-1">
            <h3 className="font-medium text-neutral-950">天梯榜和排行榜有什么不一样？</h3>
            <p className="text-xs text-neutral-600">排行榜按 0–100 分从高到低排序；<a href="/tier-list/" className="underline">天梯榜</a> 先按风险等级（低/中/高）分三档，再在档内排序。</p>
          </div>
        </div>
      </section>

      <DisclosureBanner />
      <ConversionHook />
    </div>
  );
}
