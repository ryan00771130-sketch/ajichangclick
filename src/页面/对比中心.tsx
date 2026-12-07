import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ENRICHED_BRANDS, getComparePairs } from '../lib/seoMatrix';
import { DisclosureBanner, ConversionHook } from '../components/PageChrome';

export function 对比中心({ pairSlug }: { pairSlug?: string }) {
  const pairs = getComparePairs();
  const activePair = pairSlug ? pairs.find((p) => p.slug === pairSlug) : null;

  if (activePair) {
    const { a, b } = activePair;
    return (
      <div className="space-y-10 max-w-4xl">
        <header className="space-y-3 border-b border-neutral-200 pb-6">
          <div className="text-xs text-neutral-500">
            <a href="/" className="hover:underline">首页</a> / <a href="/compare/" className="hover:underline">机场对比</a> / {a.name} vs {b.name}
          </div>
          <h1 className="text-3xl font-semibold text-neutral-950">
            {a.name} vs {b.name} 对比：价格、参数指数与适用场景
          </h1>
          <p className="text-sm text-neutral-600">
            基于公开资费与线路参数直接对比，不编造测速结果。
          </p>
        </header>

        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-3 px-4">对比项</th>
                <th className="py-3 px-4">{a.name}</th>
                <th className="py-3 px-4">{b.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              <tr>
                <td className="py-3 px-4 font-medium">参数指数</td>
                <td className="py-3 px-4 font-semibold">{a.indexScore} / 100</td>
                <td className="py-3 px-4 font-semibold">{b.indexScore} / 100</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">最低月付</td>
                <td className="py-3 px-4">¥{a.minMonthlyPrice}</td>
                <td className="py-3 px-4">¥{b.minMonthlyPrice}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">最低单价 / GB</td>
                <td className="py-3 px-4">¥{a.minPerGb.toFixed(2)}</td>
                <td className="py-3 px-4">¥{b.minPerGb.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">套餐档位数</td>
                <td className="py-3 px-4">{a.plans.length} 档</td>
                <td className="py-3 px-4">{b.plans.length} 档</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">优惠码</td>
                <td className="py-3 px-4">{a.couponCode || '无'}</td>
                <td className="py-3 px-4">{b.couponCode || '无'}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">iOS 识别码</td>
                <td className="py-3 px-4">{a.iosId || '未提供'}</td>
                <td className="py-3 px-4">{b.iosId || '未提供'}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">官网直达</td>
                <td className="py-3 px-4">
                  <a href={`/go/${a.goSlug}/`} rel="sponsored nofollow noopener" target="_blank" className="inline-flex items-center gap-1 underline">
                    {a.name}官网 <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                  </a>
                </td>
                <td className="py-3 px-4">
                  <a href={`/go/${b.goSlug}/`} rel="sponsored nofollow noopener" target="_blank" className="inline-flex items-center gap-1 underline">
                    {b.name}官网 <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <DisclosureBanner />
        <ConversionHook />
      </div>
    );
  }

  return (
    <div className="space-y-12 max-w-4xl">
      <header className="space-y-3 border-b border-neutral-200 pb-6">
        <div className="text-xs text-neutral-500">
          <a href="/" className="hover:underline">首页</a> / 机场对比
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
          机场对比表：{ENRICHED_BRANDS.length} 家品牌参数与 {pairs.length} 组一对一对比
        </h1>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-neutral-950">一对一 PK 对比（{pairs.length} 组）</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          {pairs.map((p) => (
            <a
              key={p.slug}
              href={`/compare/${p.slug}/`}
              className="border border-neutral-200 rounded-sm p-3.5 hover:bg-neutral-50 flex items-center justify-between"
            >
              <span className="font-medium text-neutral-900">{p.a.name} vs {p.b.name}</span>
              <span className="text-neutral-400">→</span>
            </a>
          ))}
        </div>
      </section>

      <DisclosureBanner />
      <ConversionHook />
    </div>
  );
}
