import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  ENRICHED_BRANDS,
  FEATURED_BRANDS,
  TOPIC_DEFINITIONS,
  TOP_PICK,
} from '../lib/seoMatrix';
import { TopRecommendedCard, DisclosureBanner } from '../components/PageChrome';

interface Props {
  copiedCode: string | null;
  onCopy: (code: string) => void;
}

export function 首页({ copiedCode, onCopy }: Props) {
  const totalBrands = ENRICHED_BRANDS.length;
  const totalPlans = ENRICHED_BRANDS.reduce((s, b) => s + b.plans.length, 0);
  const minPrice = Math.min(...ENRICHED_BRANDS.map((b) => b.minMonthlyPrice));
  const maxEntryPrice = Math.max(...ENRICHED_BRANDS.map((b) => b.minMonthlyPrice));
  const tier1Count = ENRICHED_BRANDS.filter((b) => b.tier === 1).length;
  const byIndex = [...ENRICHED_BRANDS].sort((a, b) => b.indexScore - a.indexScore);
  const byPrice = [...ENRICHED_BRANDS].sort((a, b) => a.minMonthlyPrice - b.minMonthlyPrice);

  return (
    <div className="space-y-16 max-w-4xl">
      {/* 1. Pillar Hero */}
      <section className="space-y-6 border-b border-neutral-200 pb-10">
        <div className="text-xs text-neutral-500">
          2027 年度更新 · 收录 {totalBrands} 家品牌 · {totalPlans} 档公开套餐
        </div>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-950 leading-[1.15]">
          机场推荐 2027：{totalBrands} 家机场价格、线路与避坑对比
        </h1>
        <p className="text-base text-neutral-700 leading-relaxed">
          <strong>一句话结论：</strong>
          主力首选{' '}
          <a href={`/reviews/${TOP_PICK.slug}/`} className="underline underline-offset-4 font-semibold text-neutral-950">
            {TOP_PICK.name}
          </a>
          （参数指数 {TOP_PICK.indexScore}/100，月付 ¥{TOP_PICK.minMonthlyPrice} 起）；全站所有数据均按公开资费与线路规格计算，不编造测速截图。
        </p>

        {/* Computed Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
          <div className="border border-neutral-200 rounded-sm p-3.5">
            <div className="text-neutral-500">收录品牌</div>
            <div className="text-xl font-semibold text-neutral-950 mt-1">{totalBrands} 家</div>
          </div>
          <div className="border border-neutral-200 rounded-sm p-3.5">
            <div className="text-neutral-500">核对套餐</div>
            <div className="text-xl font-semibold text-neutral-950 mt-1">{totalPlans} 档</div>
          </div>
          <div className="border border-neutral-200 rounded-sm p-3.5">
            <div className="text-neutral-500">入门月付区间</div>
            <div className="text-xl font-semibold text-neutral-950 mt-1">¥{minPrice}–¥{maxEntryPrice}</div>
          </div>
          <div className="border border-neutral-200 rounded-sm p-3.5">
            <div className="text-neutral-500">第一梯队（低风险）</div>
            <div className="text-xl font-semibold text-neutral-950 mt-1">{tier1Count} 家</div>
          </div>
        </div>
      </section>

      <TopRecommendedCard copiedCode={copiedCode} onCopy={onCopy} />

      {/* 2. 4 Core Concepts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">先弄懂四个核心概念：机场、订阅、节点、客户端</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-2.5 px-4">概念</th>
                <th className="py-2.5 px-4">通俗解释</th>
                <th className="py-2.5 px-4">选购时看什么</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              <tr>
                <td className="py-2.5 px-4 font-medium">机场</td>
                <td className="py-2.5 px-4 text-neutral-600">提供多条海外代理线路的服务商</td>
                <td className="py-2.5 px-4 text-neutral-600">看是否支持月付、线路类型与风险等级</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-medium">订阅链接</td>
                <td className="py-2.5 px-4 text-neutral-600">一串能自动拉取节点列表的网址</td>
                <td className="py-2.5 px-4 text-neutral-600">等同于账号密码，切勿公开分享</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-medium">节点与倍率</td>
                <td className="py-2.5 px-4 text-neutral-600">具体地区的服务器入口及流量扣费比例</td>
                <td className="py-2.5 px-4 text-neutral-600">优先 1x 倍率，警惕高倍率节点消耗流量</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-medium">客户端</td>
                <td className="py-2.5 px-4 text-neutral-600">本地运行代理规则的软件（如小火箭、Clash）</td>
                <td className="py-2.5 px-4 text-neutral-600">确认是否支持通用第三方客户端</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Checklist */}
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-neutral-950">付款前核对五件事</h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-neutral-700">
          <li><strong>能不能月付</strong>：新品牌一律先月付试错，不要直接年付。</li>
          <li><strong>线路写的是什么</strong>：优先 IPLC / IEPL 专线，其次 BGP 中转。</li>
          <li><strong>流量倍率</strong>：确认主力节点是否为 1x 倍率，避免 100GB 实际只够用 50GB。</li>
          <li><strong>设备数限制</strong>：多设备或家庭共用优先选“不限设备”或明确并发数。</li>
          <li><strong>客户端兼容性</strong>：确认支持 Clash Verge Rev、Shadowrocket 等通用客户端。</li>
        </ol>
      </section>

      {/* 4. Featured Picks */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-neutral-950">本站主推 {FEATURED_BRANDS.length} 家（{TOP_PICK.name}领衔）</h2>
        <div className="space-y-6">
          {FEATURED_BRANDS.map((b, i) => (
            <div key={b.id} className="border border-neutral-200 rounded-sm p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-neutral-950">
                  {i + 1}.{' '}
                  <a href={`/reviews/${b.slug}/`} className="hover:underline underline-offset-4">
                    {b.name}
                  </a>
                  <span className="ml-2 text-xs font-normal text-neutral-500">
                    ¥{b.minMonthlyPrice}/月起 · 指数 {b.indexScore}
                  </span>
                </h3>
                <div className="flex items-center gap-2">
                  {b.couponCode && (
                    <button
                      type="button"
                      onClick={() => onCopy(b.couponCode)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs border border-neutral-300 rounded-sm hover:bg-neutral-50"
                    >
                      {copiedCode === b.couponCode ? <Check className="w-3 h-3" strokeWidth={1.25} /> : null}
                      优惠码 {b.couponCode}
                    </button>
                  )}
                  <a
                    href={`/go/${b.goSlug}/`}
                    rel="sponsored nofollow noopener"
                    target="_blank"
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-neutral-950 text-white rounded-sm hover:bg-neutral-800"
                  >
                    官网 <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                  </a>
                </div>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">{b.summary}</p>
              <div className="flex flex-wrap gap-3 text-xs text-neutral-500 pt-1">
                <a href={`/reviews/${b.slug}/`} className="hover:underline text-neutral-800">查看完整评测 →</a>
                {b.id !== TOP_PICK.id && (
                  <a href={`/compare/${TOP_PICK.slug}-vs-${b.slug}/`} className="hover:underline text-neutral-800">
                    {TOP_PICK.name} vs {b.name} →
                  </a>
                )}
                <span>核对日期：{b.verifiedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Master Spec Table */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold text-neutral-950">{totalBrands} 家机场价格与规格全景总表</h2>
          <a href="/ranking/" className="text-xs text-neutral-600 hover:underline">查看完整排行榜 →</a>
        </div>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-2.5 px-3">品牌</th>
                <th className="py-2.5 px-3">指数</th>
                <th className="py-2.5 px-3">风险</th>
                <th className="py-2.5 px-3">最低月付</th>
                <th className="py-2.5 px-3">最低 ¥/GB</th>
                <th className="py-2.5 px-3">优惠码</th>
                <th className="py-2.5 px-3">直达</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {ENRICHED_BRANDS.map((b) => (
                <tr key={b.id}>
                  <td className="py-2.5 px-3 font-medium">
                    <a href={`/reviews/${b.slug}/`} className="hover:underline text-neutral-950">{b.name}</a>
                  </td>
                  <td className="py-2.5 px-3">{b.indexScore}</td>
                  <td className="py-2.5 px-3">{b.riskLevel === 'low' ? '低' : b.riskLevel === 'medium' ? '中' : '高'}</td>
                  <td className="py-2.5 px-3">¥{b.minMonthlyPrice}</td>
                  <td className="py-2.5 px-3">¥{b.minPerGb.toFixed(2)}</td>
                  <td className="py-2.5 px-3 font-mono">{b.couponCode || '—'}</td>
                  <td className="py-2.5 px-3">
                    <a href={`/go/${b.goSlug}/`} rel="sponsored nofollow noopener" target="_blank" className="underline">
                      官网
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Leaderboards Preview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-neutral-200 rounded-sm p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-semibold text-neutral-950">参数指数榜 Top 5</h2>
            <a href="/ranking/" className="text-xs text-neutral-500 hover:underline">全部 →</a>
          </div>
          <ol className="space-y-1.5 text-xs text-neutral-700">
            {byIndex.slice(0, 5).map((b, i) => (
              <li key={b.id} className="flex justify-between">
                <span>{i + 1}. <a href={`/reviews/${b.slug}/`} className="hover:underline">{b.name}</a></span>
                <span>{b.indexScore} 分</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="border border-neutral-200 rounded-sm p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-semibold text-neutral-950">低价入门榜 Top 5</h2>
            <a href="/ranking/" className="text-xs text-neutral-500 hover:underline">全部 →</a>
          </div>
          <ol className="space-y-1.5 text-xs text-neutral-700">
            {byPrice.slice(0, 5).map((b, i) => (
              <li key={b.id} className="flex justify-between">
                <span>{i + 1}. <a href={`/reviews/${b.slug}/`} className="hover:underline">{b.name}</a></span>
                <span>¥{b.minMonthlyPrice}/月起</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Scenario Topics */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold text-neutral-950">按场景与用途选机场</h2>
          <a href="/recommend/" className="text-xs text-neutral-600 hover:underline">全部专题 →</a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {TOPIC_DEFINITIONS.map((t) => (
            <a
              key={t.slug}
              href={`/recommend/${t.slug}/`}
              className="border border-neutral-200 rounded-sm p-3.5 hover:bg-neutral-50 space-y-1 block"
            >
              <div className="font-medium text-neutral-950">{t.title}</div>
              <div className="text-neutral-500">{ENRICHED_BRANDS.filter(t.filter).length} 家 →</div>
            </a>
          ))}
        </div>
      </section>

      {/* 7.5 All Plans Detail Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">全部 {totalPlans} 档套餐明细</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm max-h-[460px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 sticky top-0">
              <tr>
                <th className="py-2.5 px-3">品牌</th>
                <th className="py-2.5 px-3">套餐名称</th>
                <th className="py-2.5 px-3">月流量</th>
                <th className="py-2.5 px-3">折后价</th>
                <th className="py-2.5 px-3">单价/GB</th>
                <th className="py-2.5 px-3">周期</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {ENRICHED_BRANDS.flatMap((b) =>
                b.plans.map((p, idx) => (
                  <tr key={`${b.id}-${idx}`}>
                    <td className="py-2 px-3 font-medium">
                      <a href={`/reviews/${b.slug}/`} className="hover:underline">{b.name}</a>
                    </td>
                    <td className="py-2 px-3">{p.tier}</td>
                    <td className="py-2 px-3">{p.monthlyTrafficGb} GB</td>
                    <td className="py-2 px-3">¥{p.finalPriceCny}</td>
                    <td className="py-2 px-3">
                      {p.monthlyTrafficGb > 0 ? `¥${(p.finalPriceCny / p.monthlyTrafficGb).toFixed(2)}` : '—'}
                    </td>
                    <td className="py-2 px-3">{p.billingCycle}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7.6 Worked Example & Selection Matrix */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-neutral-950">参数指数算例：{TOP_PICK.name}（{TOP_PICK.indexScore} 分）</h2>
        <div className="border border-neutral-200 rounded-sm p-5 text-xs text-neutral-700 space-y-2">
          <p>
            按公开规则拆解：线路规格 <strong>{TOP_PICK.scoreBreakdown.lineSpec}</strong> + 运营基准 <strong>{TOP_PICK.scoreBreakdown.operatingYears}</strong> + 试错成本 <strong>{TOP_PICK.scoreBreakdown.trialCost}</strong> + 流量单价 <strong>{TOP_PICK.scoreBreakdown.pricePerGb}</strong> + 设备与客户端 <strong>{TOP_PICK.scoreBreakdown.devicesAndClients}</strong> + 灵活度 <strong>{TOP_PICK.scoreBreakdown.flexibility}</strong> = <strong>{TOP_PICK.indexScore} 分</strong>。
            详见 <a href="/methodology/" className="underline">评分方法与风险规则</a>。
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-neutral-950">按预算、设备与三网宽带选 + 主备搭配</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="border border-neutral-200 rounded-sm p-4 space-y-2">
            <div className="font-semibold text-neutral-950">移动 / 联通 / 电信宽带</div>
            <p className="text-neutral-600">晚高峰跨网丢包明显，优先选 IPLC/IEPL 专线或 BGP 三网优化入口（<a href="/recommend/isp-optimized/" className="underline">查看专题</a>）。</p>
          </div>
          <div className="border border-neutral-200 rounded-sm p-4 space-y-2">
            <div className="font-semibold text-neutral-950">主力 + 备用怎么搭</div>
            <p className="text-neutral-600">主力选 {TOP_PICK.name} 等第一梯队专线，备用搭配低价月付或按量永久流量包（<a href="/recommend/backup/" className="underline">查看备用专题</a>）。</p>
          </div>
          <div className="border border-neutral-200 rounded-sm p-4 space-y-2">
            <div className="font-semibold text-neutral-950">新手避坑与排错</div>
            <p className="text-neutral-600">先月付、核对 1x 倍率、不买魔改客户端。连不上按 <a href="/issues/cannot-connect/" className="underline">六层排查</a>。</p>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-neutral-950">常见问题</h2>
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
          <div className="py-4 space-y-1">
            <h3 className="font-medium text-neutral-950">2027 年机场推荐第一名是哪家？</h3>
            <p className="text-xs text-neutral-600">
              综合参数指数与套餐透明度，本站首推 <a href={`/reviews/${TOP_PICK.slug}/`} className="underline">{TOP_PICK.name}</a>。
            </p>
          </div>
          <div className="py-4 space-y-1">
            <h3 className="font-medium text-neutral-950">第一次买机场，月付还是年付？</h3>
            <p className="text-xs text-neutral-600">一律建议先月付体验晚高峰稳定性，确认符合自己宽带环境后再考虑季付或年付。</p>
          </div>
          <div className="py-4 space-y-1">
            <h3 className="font-medium text-neutral-950">为什么不放测速截图排名？</h3>
            <p className="text-xs text-neutral-600">测速受本地运营商、地区与时段影响极大，单次测速无法代表长期体验，详见 <a href="/methodology/" className="underline">评分方法说明</a>。</p>
          </div>
        </div>
      </section>

      <DisclosureBanner />
    </div>
  );
}
