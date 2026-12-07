import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import tutorials from '../data/tutorials.json';

export function 教程详情页({ slug }: { slug: string }) {
  const publishedTutorials = tutorials.filter((t) => t.publishStatus === 'published');
  const tut = publishedTutorials.find((t) => t.slug === slug) ?? publishedTutorials[0];
  const parentHref = tut.category === 'tools' ? '/tools/' : '/tutorials/';
  const parentLabel = tut.category === 'tools' ? '工具导航' : '客户端教程';

  return (
    <article className="space-y-8">
      <nav aria-label="面包屑导航" className="text-xs text-neutral-500 flex items-center gap-1.5">
        <a href="/" className="hover:text-neutral-900">主页</a>
        <span>/</span>
        <a href={parentHref} className="hover:text-neutral-900">{parentLabel}</a>
        <span>/</span>
        <span className="text-neutral-900 truncate">{tut.name}</span>
      </nav>

      <header className="space-y-4 border-b border-neutral-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">{tut.title.split('｜')[0]}</h1>
        <p data-geo-summary className="text-sm text-neutral-700 leading-relaxed bg-neutral-50 border border-neutral-200 p-4 rounded-sm">
          {tut.name}（2026年12月核验）属于纯净中立的网络工具与客户端指南，适用于 {((tut as { platform?: string[] }).platform ?? ['多平台']).join(' / ')} 环境。请通过下方官方入口获取安装包，切勿使用来源不明的第三方修改版。
        </p>
        <a
          href={tut.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-4 py-2 text-xs bg-neutral-950 text-white hover:bg-neutral-800 rounded-sm"
        >
          <span>{tut.officialLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
        </a>
      </header>

      <section id="overview" className="space-y-3">
        <h2 id="what-is-it" className="text-lg font-semibold text-neutral-950">1. {tut.name} 是什么？适合哪些使用场景？</h2>
        <p className="text-sm text-neutral-700 leading-relaxed">{tut.description}</p>
      </section>

      <section id="compatibility" className="space-y-3">
        <h2 id="platform-support" className="text-lg font-semibold text-neutral-950">2. 2026 年支持平台与协议兼容对照表</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-2 px-3 font-medium">项目</th>
                <th className="py-2 px-3 font-medium">核验说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              <tr><td className="py-2 px-3 font-medium">适用平台</td><td className="py-2 px-3">{((tut as { platform?: string[] }).platform ?? ['Web / 全平台']).join(' / ')}</td></tr>
              <tr><td className="py-2 px-3 font-medium">官方获取</td><td className="py-2 px-3">GitHub Releases / App Store 官方页面</td></tr>
              <tr><td className="py-2 px-3 font-medium">商业属性</td><td className="py-2 px-3">纯净中立工具，不含任何商业机场推广</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="setup-steps" className="space-y-6">
        <h2 id="usage-steps" className="text-lg font-semibold text-neutral-950">3. {tut.name} 安装与配置操作步骤有哪些？</h2>
        <div className="space-y-6">
          {tut.steps.map((step, idx) => (
            <div key={step} className="border border-neutral-200 p-5 rounded-sm space-y-3">
              <div className="text-sm font-medium text-neutral-950">{step}</div>
              <img
                src={`/images/tutorials/${tut.slug}/step-${idx + 1}.svg`}
                alt={`${tut.name} 步骤 ${idx + 1} 操作界面示意图`}
                width={560}
                height={140}
                className="w-full max-w-xl h-auto border border-neutral-200 rounded-sm"
              />
            </div>
          ))}
        </div>
      </section>

      <section id="troubleshooting" className="space-y-4">
        <h2 id="common-issues" className="text-lg font-semibold text-neutral-950">4. 常见连接超时与配置失败怎么排查？</h2>
        <ul className="list-disc pl-5 space-y-2.5 text-sm text-neutral-700 leading-relaxed">
          <li><strong>订阅链接导入失败：</strong>先确认本地未同时开启其他代理软件或系统 VPN；若直连拉取订阅超时，可尝试切换手机热点或向服务商获取备用订阅域名。</li>
          <li><strong>节点全部超时（Timeout）：</strong>检查设备系统时间是否与网络时间同步，时间偏差超过 60 秒会直接导致 TLS 握手失败。</li>
          <li><strong>能连上但 AI / 流媒体打不开：</strong>部分节点出口 IP 已被目标平台风控，建议先用 <a href="/tutorials/scamalytics-ip-purity-guide/" className="underline underline-offset-4 text-neutral-950">Scamalytics IP 纯净度检测</a> 查看欺诈分值并切换其他地区节点。</li>
          <li><strong>开启后国内网站变慢：</strong>检查客户端模式是否误选为「全局（Global）」，日常使用请切换为「规则（Rule）」模式。</li>
          <li><strong>网页打不开或分流失效：</strong>可能是本地 DNS 劫持或泄漏，建议配合 <a href="/tutorials/dnsleaktest-guide/" className="underline underline-offset-4 text-neutral-950">DNSLeakTest 防泄漏检测教程</a> 排查并开启 Fake-IP。</li>
          <li><strong>终端或游戏不走代理：</strong>仅开启系统代理只接管浏览器流量，命令行或游戏需在客户端内开启「TUN 虚拟网卡模式」。</li>
        </ul>
      </section>

      <section id="faq" className="space-y-4">
        <h2 id="faq-section" className="text-lg font-semibold text-neutral-950">5. {tut.name} 高频常见问题（FAQ）</h2>
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
          <div className="py-3 space-y-1">
            <div className="font-medium text-neutral-950">{tut.name} 需要付费吗？</div>
            <p className="text-neutral-600">
              {tut.name.includes('Shadowrocket')
                ? '需要。Shadowrocket 在外区 App Store 为一次性买断制付费应用，具体价格以商店实时显示为准。'
                : '不需要。该工具或开源客户端可按本页顶部官方入口免费获取使用。'}
            </p>
          </div>
          <div className="py-3 space-y-1">
            <div className="font-medium text-neutral-950">导入订阅后节点全部超时怎么办？</div>
            <p className="text-neutral-600">先核对本地系统时间并关闭冲突代理，再参照 <a href="#common-issues" className="underline underline-offset-4 text-neutral-950">第 4 节排查步骤</a> 逐项检查。</p>
          </div>
          <div className="py-3 space-y-1">
            <div className="font-medium text-neutral-950">如何判断当前节点 IP 是否干净？</div>
            <p className="text-neutral-600">可使用 <a href="/tutorials/scamalytics-ip-purity-guide/" className="underline underline-offset-4 text-neutral-950">Scamalytics IP 纯净度检测教程</a> 查看欺诈分值。</p>
          </div>
        </div>
      </section>

      <section id="related" className="space-y-3 pt-2">
        <h2 id="related-reading" className="text-lg font-semibold text-neutral-950">6. 相关教程与工具推荐</h2>
        <div className="flex flex-wrap gap-3 text-xs">
          <a href="/recommendations/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">机场推荐与资费对比</a>
          <a href="/tutorials/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">全部客户端教程</a>
          <a href="/tools/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">测速与诊断工具导航</a>
        </div>
      </section>
    </article>
  );
}
