import React from 'react';
import site from '../data/site.json';

export function 关于() {
  return (
    <article className="space-y-10">
      <header className="space-y-3 border-b border-neutral-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">关于爱机场</h1>
        <p className="text-sm text-neutral-600 leading-relaxed">{site.defaultDescription}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-950">1. 站点定位与内容体系</h2>
        <p className="text-sm text-neutral-700 leading-relaxed">
          本站围绕「公开资费整理、纯净客户端教程、权威诊断工具导航」三大板块构建，帮助用户在购买或配置网络代理服务前，快速核对月付门槛、不限时流量单价、重置周期与设备并发限制。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-950">2. 数据核验与诚实度原则</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-neutral-700 leading-relaxed">
          <li>所有套餐价格、优惠码与重置规则均以服务商后台公开条款为准，并标注核验日期。</li>
          <li>本站不提供主观速度、延迟或稳定性跑分，未核实字段如实标注「待核验」。</li>
          <li>客户端配置教程保持纯粹中立，不夹带任何商业推广链接或优惠码。</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-neutral-950">3. 联盟披露与联系方式</h2>
        <p className="text-sm text-neutral-700 leading-relaxed">
          {site.disclosureText} 站内推广链接均通过独立跳转隔离并明确标注属性。如需勘误或联系编辑部，请发送邮件至 <span className="font-mono text-neutral-900">{site.contact}</span>。
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-neutral-600">
          <a href="/methodology/" className="underline underline-offset-4 hover:text-neutral-950">查看核验方法论</a>
          <a href="/disclosure/" className="underline underline-offset-4 hover:text-neutral-950">查看联盟披露声明</a>
          <a href="/changelog/" className="underline underline-offset-4 hover:text-neutral-950">查看全站更新动态</a>
        </div>
      </section>
    </article>
  );
}
