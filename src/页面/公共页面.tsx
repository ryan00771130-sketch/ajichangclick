import React from 'react';
import site from '../data/site.json';
import posts from '../data/posts.json';
import tutorials from '../data/tutorials.json';

export function 公共页面({ currentPath }: { currentPath: string }) {
  const publishedPosts = posts.filter((p) => p.publishStatus === 'published');
  const publishedTutorials = tutorials.filter((t) => t.publishStatus === 'published');

  if (currentPath === '/methodology/') {
    return (
      <article className="space-y-8 max-w-3xl">
        <header className="space-y-3 border-b border-neutral-200 pb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">公开资费与条款核验方法论</h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            说明本站如何收集、核对与标注网络代理服务及客户端的相关资料，确保每项参数可追溯。
          </p>
        </header>
        <section className="space-y-3 text-sm text-neutral-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-neutral-950">1. 资料来源与核验范围</h2>
          <p>本站仅采信服务商官网及后台公开显示的套餐价格、流量额度、优惠码适用范围、流量重置规则，以及客户端 GitHub Releases / App Store 官方文档。</p>
        </section>
        <section className="space-y-3 text-sm text-neutral-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-neutral-950">2. 数据状态标注口径</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>品牌资料（vendor）：</strong>直接来自服务商公开套餐页，并标注核验日期。</li>
            <li><strong>待核验（unverified）：</strong>尚未完成公开资料二次确认的字段，绝不凭空编造数字。</li>
          </ul>
        </section>
        <section className="space-y-3 text-sm text-neutral-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-neutral-950">3. 客观免责声明</h2>
          <p>本站不提供主观速度、延迟或稳定性跑分；受本地运营商与跨境链路波动影响，建议新用户先通过最小月付或按量包自行验证。</p>
        </section>
      </article>
    );
  }

  if (currentPath === '/disclosure/') {
    return (
      <article className="space-y-8 max-w-3xl">
        <header className="space-y-3 border-b border-neutral-200 pb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">联盟推广披露与编辑独立性声明</h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {site.disclosureText} 以下说明本站的商业推广规范与内容隔离原则。
          </p>
        </header>
        <section className="space-y-3 text-sm text-neutral-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-neutral-950">1. 推广链接与属性规范</h2>
          <p>站内所有商业服务商跳转链接均统一通过 <code className="text-xs bg-neutral-100 px-1 py-0.5 rounded-sm">/go/*</code> 隔离，并强制添加 <code className="text-xs bg-neutral-100 px-1 py-0.5 rounded-sm">rel="sponsored nofollow noopener noreferrer"</code> 属性，以明确区分自然编辑内容与商业推广。</p>
        </section>
        <section className="space-y-3 text-sm text-neutral-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-neutral-950">2. 教程中立与编辑独立性</h2>
          <p>客户端配置教程与测速诊断工具页面保持纯粹中立，不夹带任何商业推广链接或优惠码；本站不冒充任何服务商官方，亦不代为承诺退款或服务质量。</p>
        </section>
      </article>
    );
  }

  return (
    <article className="space-y-8">
      <header className="space-y-3 border-b border-neutral-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">全站内容索引与 HTML 站点地图</h1>
        <p className="text-sm text-neutral-600">汇总全站核心栏目、机场资费档案、客户端配置教程与工具指南入口。</p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
        <section className="space-y-3">
          <h2 className="font-semibold text-neutral-950">核心栏目与机场档案</h2>
          <ul className="space-y-2 text-neutral-700">
            {site.nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:underline">{n.label}</a></li>
            ))}
            {publishedPosts.map((p) => (
              <li key={p.id}><a href={`/posts/${p.slug}/`} className="hover:underline">{p.title.split('｜')[0]}</a></li>
            ))}
          </ul>
        </section>
        <section className="space-y-3">
          <h2 className="font-semibold text-neutral-950">客户端与工具教程</h2>
          <ul className="space-y-2 text-neutral-700">
            {publishedTutorials.map((t) => (
              <li key={t.id}><a href={`/tutorials/${t.slug}/`} className="hover:underline">{t.name} — {t.title.split('｜')[0]}</a></li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
