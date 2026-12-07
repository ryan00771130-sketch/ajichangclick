import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ENRICHED_BRANDS, TOPIC_DEFINITIONS } from '../lib/seoMatrix';
import { TopRecommendedCard, DisclosureBanner, ConversionHook } from '../components/PageChrome';

export function 场景专题({
  topicSlug,
  copiedCode,
  onCopy,
}: {
  topicSlug?: string;
  copiedCode: string | null;
  onCopy: (code: string) => void;
}) {
  const topic = topicSlug ? TOPIC_DEFINITIONS.find((t) => t.slug === topicSlug) : null;

  if (topic) {
    const matched = ENRICHED_BRANDS.filter(topic.filter);
    return (
      <div className="space-y-10 max-w-4xl">
        <header className="space-y-3 border-b border-neutral-200 pb-6">
          <div className="text-xs text-neutral-500">
            <a href="/" className="hover:underline">首页</a> / <a href="/recommend/" className="hover:underline">分类推荐</a> / {topic.title}
          </div>
          <h1 className="text-3xl font-semibold text-neutral-950">{topic.title}（2027）</h1>
          <p className="text-sm text-neutral-600">{topic.desc} 共筛选出 {matched.length} 家符合条件的品牌。</p>
        </header>

        <TopRecommendedCard copiedCode={copiedCode} onCopy={onCopy} />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-neutral-950">符合条件的品牌（{matched.length} 家）</h2>
          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {matched.map((b) => (
              <div key={b.id} className="py-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a href={`/reviews/${b.slug}/`} className="text-base font-semibold text-neutral-950 hover:underline">
                    {b.name}
                  </a>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-neutral-500">最低 ¥{b.minMonthlyPrice}/月</span>
                    <span className="text-neutral-500">指数 {b.indexScore}</span>
                    <a
                      href={`/go/${b.goSlug}/`}
                      rel="sponsored nofollow noopener"
                      target="_blank"
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-950 text-white rounded-sm"
                    >
                      官网 <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                    </a>
                  </div>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">{b.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <DisclosureBanner />
        <ConversionHook />
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-4xl">
      <header className="space-y-3 border-b border-neutral-200 pb-6">
        <div className="text-xs text-neutral-500">
          <a href="/" className="hover:underline">首页</a> / 分类推荐
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
          分类推荐：按预算、线路、设备与用途选机场（{TOPIC_DEFINITIONS.length} 个专题）
        </h1>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TOPIC_DEFINITIONS.map((t) => {
          const count = ENRICHED_BRANDS.filter(t.filter).length;
          return (
            <a
              key={t.slug}
              href={`/recommend/${t.slug}/`}
              className="border border-neutral-200 rounded-sm p-5 hover:bg-neutral-50 space-y-2 block"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-neutral-950">{t.title}</h2>
                <span className="text-xs text-neutral-400">{count} 家 →</span>
              </div>
              <p className="text-xs text-neutral-600">{t.desc}</p>
            </a>
          );
        })}
      </div>

      <DisclosureBanner />
      <ConversionHook />
    </div>
  );
}
