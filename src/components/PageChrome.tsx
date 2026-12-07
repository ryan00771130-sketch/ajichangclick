import React from 'react';
import { ArrowUpRight, Check, ShieldAlert } from 'lucide-react';
import { ENRICHED_BRANDS, TOP_PICK, TOPIC_DEFINITIONS } from '../lib/seoMatrix';

export function TopRecommendedCard({
  copiedCode,
  onCopy,
}: {
  copiedCode: string | null;
  onCopy: (code: string) => void;
}) {
  const b = TOP_PICK;
  if (!b) return null;
  return (
    <div className="border border-neutral-200 rounded-sm p-5 bg-neutral-50/70 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-0.5 bg-neutral-950 text-white rounded-sm">本站首推</span>
          <a href={`/reviews/${b.slug}/`} className="text-base font-semibold text-neutral-950 hover:underline underline-offset-4">
            {b.name}
          </a>
          <span className="text-xs text-neutral-500">参数指数 {b.indexScore} · 风险：{b.riskLevel === 'low' ? '低' : b.riskLevel === 'medium' ? '中' : '高'}</span>
        </div>
        <div className="flex items-center gap-2">
          {b.couponCode && (
            <button
              type="button"
              onClick={() => onCopy(b.couponCode)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs border border-neutral-300 bg-white rounded-sm hover:bg-neutral-100"
            >
              {copiedCode === b.couponCode ? <Check className="w-3 h-3" strokeWidth={1.25} /> : null}
              优惠码：{b.couponCode}
            </button>
          )}
          <a
            href={`/go/${b.goSlug}/`}
            rel="sponsored nofollow noopener"
            target="_blank"
            className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-neutral-950 text-white rounded-sm hover:bg-neutral-800"
          >
            直达官网 <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
          </a>
        </div>
      </div>
      <p className="text-xs text-neutral-600 leading-relaxed">{b.summary}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {b.plans.slice(0, 3).map((p, idx) => (
          <span key={idx} className="px-2.5 py-1 text-[11px] bg-white border border-neutral-200 rounded-sm text-neutral-700">
            {p.tier} · ¥{p.finalPriceCny} · {p.monthlyTrafficGb}GB
          </span>
        ))}
      </div>
    </div>
  );
}

export function DisclosureBanner() {
  return (
    <div className="border-l-2 border-neutral-300 pl-4 py-1 text-xs text-neutral-500 space-y-1">
      <div className="flex items-center gap-1.5 text-neutral-700 font-medium">
        <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.25} />
        中立性与推广披露
      </div>
      <p>
        本站仅整理公开资费与技术参数，不销售任何网络服务。部分外链（<code>/go/</code> 302 跳转）含推广标识，但不影响参数指数与风险评级公式；AI 与流媒体解锁状态除标注实测外均为“未实测（厂商宣称）”。
      </p>
    </div>
  );
}

export function ConversionHook() {
  const alts = ENRICHED_BRANDS.slice(1, 3);
  return (
    <section className="border-t border-neutral-200 pt-10 space-y-4">
      <h2 className="text-xl font-semibold text-neutral-950">还在选机场？</h2>
      <p className="text-sm text-neutral-600">
        如果你需要直接上手，可优先看本站首推{' '}
        <a href={`/reviews/${TOP_PICK.slug}/`} className="underline underline-offset-4 text-neutral-950 font-medium">
          {TOP_PICK.name}
        </a>
        ，或对比{' '}
        {alts.map((a, i) => (
          <React.Fragment key={a.id}>
            {i > 0 && '、'}
            <a href={`/reviews/${a.slug}/`} className="underline underline-offset-4 text-neutral-950">
              {a.name}
            </a>
          </React.Fragment>
        ))}
        。也可以按需求浏览专题：
      </p>
      <div className="flex flex-wrap gap-2">
        <a href="/ranking/" className="px-3 py-1.5 text-xs border border-neutral-300 rounded-sm hover:bg-neutral-50">
          完整排行榜 →
        </a>
        <a href="/compare/" className="px-3 py-1.5 text-xs border border-neutral-300 rounded-sm hover:bg-neutral-50">
          品牌对比表 →
        </a>
        {TOPIC_DEFINITIONS.slice(0, 4).map((t) => (
          <a key={t.slug} href={`/recommend/${t.slug}/`} className="px-3 py-1.5 text-xs border border-neutral-300 rounded-sm hover:bg-neutral-50">
            {t.title} →
          </a>
        ))}
      </div>
    </section>
  );
}
