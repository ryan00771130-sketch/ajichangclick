import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ENRICHED_BRANDS, TOP_PICK } from '../lib/seoMatrix';
import { TopRecommendedCard, DisclosureBanner, ConversionHook } from '../components/PageChrome';

export function 品牌库({
  mode = 'providers',
  copiedCode = null,
  onCopy = () => {},
}: {
  mode?: 'providers' | 'database' | 'methodology' | 'reviews';
  copiedCode?: string | null;
  onCopy?: (code: string) => void;
}) {
  const totalPlans = ENRICHED_BRANDS.reduce((acc, b) => acc + b.plans.length, 0);
  const avgMinPrice = (
    ENRICHED_BRANDS.reduce((acc, b) => acc + b.minMonthlyPrice, 0) / ENRICHED_BRANDS.length
  ).toFixed(1);

  return (
    <div className="space-y-12 max-w-4xl">
      <header className="space-y-4 border-b border-neutral-200 pb-8">
        <div className="text-xs text-neutral-500">
          <a href="/" className="hover:underline">首页</a> /{' '}
          {mode === 'methodology'
            ? '评分方法与资料来源'
            : mode === 'database'
            ? '机场数据报告'
            : mode === 'reviews'
            ? '机场评测汇总'
            : '机场品牌库'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
          {mode === 'methodology'
            ? '评分方法、风险扣分规则与中立性声明'
            : mode === 'database'
            ? `机场数据报告：${ENRICHED_BRANDS.length} 家品牌与 ${totalPlans} 档套餐统计`
            : mode === 'reviews'
            ? `机场评测 2027：${ENRICHED_BRANDS.length} 家品牌逐家评测与参数汇总`
            : `机场品牌库（共 ${ENRICHED_BRANDS.length} 家）`}
        </h1>
      </header>

      {mode === 'reviews' && <TopRecommendedCard copiedCode={copiedCode} onCopy={onCopy} />}

      {mode === 'methodology' ? (
        <section className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <h2 className="text-xl font-semibold text-neutral-950">参数指数（0–100 分）计算规则</h2>
          <p>所有品牌均按同一套公开参数公式打分，与商业合作或推广链接完全独立：</p>
          <ul className="list-disc pl-5 space-y-2 text-xs">
            <li><strong>线路规格（30 分）</strong>：全专线 30 分；专线+中转 24 分；中转/直连 14 分；未公开 10 分。</li>
            <li><strong>运营年限（20 分）</strong>：未公开或 &lt;2 年按保守基准分计。</li>
            <li><strong>试错成本（15 分）</strong>：最低首付 ≤15 元得 15 分，≤25 元得 12 分，≤40 元得 9 分，≤60 元得 6 分。</li>
            <li><strong>流量单价（15 分）</strong>：最低 ¥/GB ≤0.15 得 15 分，≤0.20 得 12 分，≤0.30 得 9 分。</li>
            <li><strong>设备与客户端（10 分）</strong>：不限设备 5 分 + 支持通用客户端（Shadowrocket/Clash 等）5 分。</li>
            <li><strong>灵活度（10 分）</strong>：支持月付 4 分 + 提供不限时流量包 3 分 + 明确退款政策 3 分。</li>
          </ul>
          <h2 className="text-xl font-semibold text-neutral-950 pt-4">风险等级扣分规则</h2>
          <p className="text-xs">累计扣分 0–1 分为低风险（第一梯队），2–3 分为中风险（第二梯队），4 分及以上为高风险（第三梯队）。</p>
        </section>
      ) : (
        <section className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="border border-neutral-200 p-4 rounded-sm">
              <div className="text-neutral-500">已收录品牌</div>
              <div className="text-2xl font-semibold text-neutral-950 mt-1">{ENRICHED_BRANDS.length} 家</div>
            </div>
            <div className="border border-neutral-200 p-4 rounded-sm">
              <div className="text-neutral-500">已核对套餐</div>
              <div className="text-2xl font-semibold text-neutral-950 mt-1">{totalPlans} 档</div>
            </div>
            <div className="border border-neutral-200 p-4 rounded-sm">
              <div className="text-neutral-500">入门月付均值</div>
              <div className="text-2xl font-semibold text-neutral-950 mt-1">¥{avgMinPrice}</div>
            </div>
          </div>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {ENRICHED_BRANDS.map((b, idx) => (
              <div key={b.id} className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-neutral-400">#{idx + 1}</span>
                    <a href={`/reviews/${b.slug}/`} className="text-base font-semibold text-neutral-950 hover:underline">
                      {b.name}
                    </a>
                    {b.id === TOP_PICK.id && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-neutral-950 text-white rounded-sm">首推</span>
                    )}
                    <span className="text-neutral-500">· 指数 {b.indexScore}</span>
                    <span className="text-neutral-500">· {b.riskLevel === 'low' ? '低风险' : b.riskLevel === 'medium' ? '中风险' : '高风险'}</span>
                    <span className="text-neutral-500">· ¥{b.minMonthlyPrice}/月起</span>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">{b.summary}</p>
                  <div className="flex flex-wrap gap-3 text-neutral-500">
                    <span>优惠码：{b.couponCode || '无'}</span>
                    <span>iOS 识别码：{b.iosId || '未提供'}</span>
                    <span>核对日期：{b.verifiedAt}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a href={`/reviews/${b.slug}/`} className="px-3 py-1.5 border border-neutral-300 rounded-sm hover:bg-neutral-50 text-neutral-900">
                    查看评测
                  </a>
                  <a
                    href={`/go/${b.goSlug}/`}
                    rel="sponsored nofollow noopener"
                    target="_blank"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-neutral-950 text-white rounded-sm hover:bg-neutral-800"
                  >
                    官网 <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <DisclosureBanner />
      <ConversionHook />
    </div>
  );
}
