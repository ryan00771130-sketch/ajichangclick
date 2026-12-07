import React from 'react';
import site from '../data/site.json';
import brands from '../data/brands.json';
import plans from '../data/plans.json';
import posts from '../data/posts.json';

export function 机场推荐() {
  const publishedPosts = posts.filter((p) => p.publishStatus === 'published');
  const publishedBrands = brands.filter((b) => b.publishStatus === 'published');

  const sceneMap: Record<string, string> = {
    shenxing: '高频月付、多档重置包备用',
    dalaoyun: '月付 8 折入门、大流量周期',
    liulianyun: '大流量月付、终身不限时备用',
    yunjiexian: '50GB 起低门槛不限时备用',
    shandianshu: '30 天周期重置、专线独享包',
    huanqiuti: '30GB 永久备用、1.2TB 超大流量'
  };

  return (
    <article className="space-y-12">
      <header className="space-y-4 border-b border-neutral-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
          2026 优质机场推荐与套餐资费横向对比
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          下表价格与流量对应各家入门周期套餐，一次性不限时流量包另列；月付、30 天重置与按量包口径不能直接混同。所有资料均来自服务商公开套餐页（核验于 2026-12-05），本站不提供主观性能测试。
        </p>
        <div className="space-y-2 pt-2 text-sm text-neutral-700 leading-relaxed">
          <div className="font-medium text-neutral-950">选购三条核心原则：</div>
          <ol className="list-decimal pl-5 space-y-1">
            <li><strong>先月付试水，不盲目大额年付：</strong>先用最小月付或按量包在本地网络跑通，再决定是否续费长周期。</li>
            <li><strong>主力月付 + 不限时备用双保险：</strong>日常高频走月付，同时备一份不过期的按量包，避免主力维护时断联。</li>
            <li><strong>客户端适配优先于单纯比价：</strong>先确认设备支持专属客户端还是通用订阅，再对比单 GB 折算成本。</li>
          </ol>
        </div>
        <div className="space-y-1.5 pt-2 text-xs text-neutral-700">
          <div className="font-medium text-neutral-950 text-sm">精选服务一览：</div>
          <ul className="list-disc pl-5 space-y-1">
            {publishedBrands.map((b) => {
              const post = publishedPosts.find((p) => p.brandId === b.id);
              return (
                <li key={`sum-${b.id}`}>
                  <a href={post ? `/posts/${post.slug}/` : `#brand-${b.id}`} className="font-medium text-neutral-950 hover:underline">{b.name}</a>
                  ：{b.summary}
                </li>
              );
            })}
          </ul>
        </div>
      </header>

      <nav aria-label="快速导航" className="border border-neutral-200 bg-neutral-50/50 p-4 rounded-sm flex flex-wrap gap-3 text-xs text-neutral-700">
        <a href="#quick-compare" className="hover:text-neutral-950 underline underline-offset-4">1. 2026 机场推荐对比</a>
        <a href="#why-selected" className="hover:text-neutral-950 underline underline-offset-4">2. 为什么精选这 {publishedBrands.length} 款</a>
        <a href="#how-to-choose" className="hover:text-neutral-950 underline underline-offset-4">3. 机场推荐怎么选</a>
        <a href="#brand-details" className="hover:text-neutral-950 underline underline-offset-4">4. 精选机场逐项说明</a>
        <a href="#rec-faq" className="hover:text-neutral-950 underline underline-offset-4">5. 常见问题 FAQ</a>
      </nav>

      <section id="quick-compare" className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-950">1. 2026 机场推荐对比</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-sm">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="py-2.5 px-3 font-medium">机场</th>
                <th className="py-2.5 px-3 font-medium">适用场景</th>
                <th className="py-2.5 px-3 font-medium">套餐与优惠</th>
                <th className="py-2.5 px-3 font-medium">客户端与识别码</th>
                <th className="py-2.5 px-3 font-medium">资料依据</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {publishedBrands.map((b) => {
                const bPlans = plans.filter((p) => p.brandId === b.id);
                const monthly = bPlans.find((p) => p.billingCycle === 'monthly');
                const yearly = bPlans.find((p) => p.billingCycle === 'yearly');
                const oneTime = bPlans.find((p) => p.billingCycle === 'one-time');
                const post = publishedPosts.find((p) => p.brandId === b.id);
                return (
                  <tr key={`cmp-${b.id}`} className="hover:bg-neutral-50/50 align-top">
                    <td className="py-3 px-3 font-medium text-neutral-950 whitespace-nowrap">
                      <a href={post ? `/posts/${post.slug}/` : '#brand-details'} className="hover:underline">
                        {b.name}
                      </a>
                    </td>
                    <td className="py-3 px-3 text-xs text-neutral-700">
                      {sceneMap[b.id] ?? '通用周期与按量'}
                    </td>
                    <td className="py-3 px-3 text-xs text-neutral-700 space-y-1">
                      {monthly && <div>月付折后 ¥{monthly.finalPriceCny}/月（{monthly.monthlyTrafficGb}GB）</div>}
                      {yearly && <div>年付特惠 ¥{yearly.listPriceCny}/年（{yearly.monthlyTrafficGb}GB/月）</div>}
                      {oneTime && <div>不限时 ¥{oneTime.listPriceCny}（{oneTime.monthlyTrafficGb}GB）</div>}
                      <div>{b.couponNote}：{b.couponCode}</div>
                    </td>
                    <td className="py-3 px-3 text-xs text-neutral-700 space-y-1">
                      <div>通用订阅 / 专属客户端</div>
                      {b.iosId && <div>iOS 识别码：{b.iosId}</div>}
                    </td>
                    <td className="py-3 px-3 text-xs text-neutral-500">
                      服务商套餐页（{b.verifiedAt} 核验）；未作近期性能测试
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section id="why-selected" className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-950">2. 为什么精选这 {publishedBrands.length} 款机场</h2>
        <p className="text-sm text-neutral-700 leading-relaxed">
          本清单只收录公开资费完整、支持主流订阅协议且具备明确优惠或按量试错方案的服务商。每家均单独核对年付特惠、月付折后成本与不限时流量包单价，避免因隐藏规则导致实际可用额度缩水。
        </p>
        <h3 id="scenario-candidates" className="text-base font-medium text-neutral-950">场景扩展与专项特色说明</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-neutral-700 leading-relaxed">
          <li><strong>低门槛不限时备用：</strong>云界线提供 ¥48.88 / 50GB 不限时包，环球梯提供 ¥39 / 30GB 永久备用包，适合作为主力之外的第二条应急线路。</li>
          <li><strong>常规月付主力：</strong>神行加速、大佬云与闪电鼠均提供 ¥15.9/月左右的 8 折月付入门档位（100GB/月），适合日常办公与流媒体访问。</li>
          <li><strong>大流量重度需求：</strong>榴莲云最高提供 800GB/月档位，环球梯极客版提供 1.2TB/月档位，适合高频下载与多设备共享。</li>
        </ul>
      </section>

      <section id="how-to-choose" className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-950">3. 机场推荐怎么选</h2>
        <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
          <div>
            <h3 id="filter-by-client" className="text-base font-medium text-neutral-950 mb-1">先按客户端筛选</h3>
            <p>Windows / macOS 桌面端建议配合 <a href="/tutorials/clash-verge-rev-setup-guide/" className="underline underline-offset-4 text-neutral-950">Clash Verge Rev</a> 或 <a href="/tutorials/mihomo-party-clash-party-guide/" className="underline underline-offset-4 text-neutral-950">Clash Party</a>；iOS 端可先核对服务商是否提供专属识别码，再参考 <a href="/tutorials/shadowrocket-ios-setup-guide/" className="underline underline-offset-4 text-neutral-950">Shadowrocket</a> 或免费客户端 <a href="/tutorials/karing-ios-free-client-guide/" className="underline underline-offset-4 text-neutral-950">Karing</a>。</p>
          </div>
          <div>
            <h3 id="filter-by-scene" className="text-base font-medium text-neutral-950 mb-1">再按使用场景选择</h3>
            <p>日常网页浏览与 AI 工具对话每月 60GB–100GB 足够；若经常观看 4K 视频或需要多台设备同时在线，建议直接选择 150GB 以上月付套餐。</p>
          </div>
          <div>
            <h3 id="filter-by-risk" className="text-base font-medium text-neutral-950 mb-1">最后看价格、试用与风险</h3>
            <p>新用户切忌一上来就购买大额年付。建议先买最小月付或低价按量包，在自己的本地宽带与移动网络下实测兼容性，确认稳定后再续费。</p>
          </div>
          <div className="border border-neutral-200 bg-neutral-50/60 p-4 rounded-sm space-y-2">
            <h3 id="checkout-checklist" className="text-sm font-semibold text-neutral-950">付款与试用检查清单</h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-neutral-600">
              <li>确认优惠码是否限周期（例如大佬云 dly88、闪电鼠 sd88 仅限月付）。</li>
              <li>确认流量重置方式（自然月 1 号清零 vs 购买日顺延 30 天）。</li>
              <li>确认按量包是否有 365 天有效期限制（如环球随行包/灵活包为 365 天有效）。</li>
              <li>付款后先在 <a href="/tools/" className="underline underline-offset-4 text-neutral-950">工具导航</a> 使用 Cloudflare 测速与 Scamalytics 检查出口质量。</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="brand-details" className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-950">4. 精选机场逐项说明</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {publishedBrands.map((b, i) => {
            const bPlans = plans.filter((p) => p.brandId === b.id);
            const monthly = bPlans.find((p) => p.billingCycle === 'monthly');
            const oneTime = bPlans.find((p) => p.billingCycle === 'one-time');
            const post = publishedPosts.find((p) => p.brandId === b.id);
            return (
              <div key={b.id} className="border border-neutral-200 p-5 rounded-sm flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 id={`brand-${b.id}`} className="text-base font-semibold text-neutral-950">
                      {i + 1}. {b.name}
                    </h3>
                    <span className="text-xs text-neutral-500 border border-neutral-200 px-1.5 py-0.5 rounded-sm">
                      券 {b.couponCode}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">{b.summary}</p>
                  <div className="text-xs text-neutral-500 pt-1 flex flex-wrap gap-3">
                    {monthly && <span>月付折后 ¥{monthly.finalPriceCny}</span>}
                    {oneTime && <span>不限时 ¥{oneTime.listPriceCny} 起</span>}
                    {b.iosId && <span>iOS 码: {b.iosId}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <a href={post ? `/posts/${post.slug}/` : '/recommendations/'} className="px-3 py-1.5 text-xs border border-neutral-300 text-neutral-900 hover:bg-neutral-50 rounded-sm">
                    资费详情
                  </a>
                  <a href={`/go/${b.goSlug}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className="px-3 py-1.5 text-xs bg-neutral-950 text-white hover:bg-neutral-800 rounded-sm">
                    前往官网
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="rec-faq" className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-950">5. 机场推荐常见问题</h2>
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
          <details className="py-3.5" open>
            <summary className="font-medium text-neutral-950 cursor-pointer list-none">2026 年哪个机场比较好？</summary>
            <p className="text-neutral-600 pt-2 leading-relaxed">没有绝对第一，取决于预算与设备。高频月付可对比神行加速、大佬云与闪电鼠；轻度备用可优先看云界线与环球梯的不限时按量包。</p>
          </details>
          <details className="py-3.5">
            <summary className="font-medium text-neutral-950 cursor-pointer list-none">新手第一次用机场选哪个？</summary>
            <p className="text-neutral-600 pt-2 leading-relaxed">建议从月付 ¥15–¥20 左右的入门套餐起步，配合本站在 <a href="/tutorials/" className="underline underline-offset-4 text-neutral-950">客户端教程</a> 中的步骤完成订阅导入。</p>
          </details>
          <details className="py-3.5">
            <summary className="font-medium text-neutral-950 cursor-pointer list-none">最便宜的机场就是最值得推荐的吗？</summary>
            <p className="text-neutral-600 pt-2 leading-relaxed">不是。过低单价往往伴随严格并发限制或高倍率节点折算，选购时需结合重置周期与实际可用额度综合判断。</p>
          </details>
          <details className="py-3.5">
            <summary className="font-medium text-neutral-950 cursor-pointer list-none">机场年付套餐值得买吗？</summary>
            <p className="text-neutral-600 pt-2 leading-relaxed">仅建议在月付连续稳定使用 2–3 个月后再考虑年付；如果是首次接触某家服务商，优先选择月付或低价按量包试错。</p>
          </details>
          <details className="py-3.5">
            <summary className="font-medium text-neutral-950 cursor-pointer list-none">一个月需要多少机场流量？</summary>
            <p className="text-neutral-600 pt-2 leading-relaxed">纯网页浏览与 AI 对话每月 30GB–60GB 即可；若经常观看高清流媒体，建议选择 150GB 以上月付档位。</p>
          </details>
          <details className="py-3.5">
            <summary className="font-medium text-neutral-950 cursor-pointer list-none">买了客户端，还需要购买机场订阅吗？</summary>
            <p className="text-neutral-600 pt-2 leading-relaxed">需要。Clash Verge Rev、Shadowrocket 等只是本地代理软件，本身不含节点，必须导入服务商提供的订阅链接才能联网。</p>
          </details>
        </div>
      </section>

      <section className="space-y-3 pt-2">
        <h2 className="text-lg font-semibold text-neutral-950">6. 推荐原则与相关阅读</h2>
        <p className="text-xs text-neutral-500">{site.disclosureText} 套餐价格与规则以服务商官网实时显示为准。</p>
        <div className="flex flex-wrap gap-3 text-xs">
          <a href="/tutorials/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">客户端配置教程</a>
          <a href="/tools/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">测速与纯净度工具</a>
          <a href="/methodology/" className="px-3 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-sm text-neutral-800">核验方法论</a>
        </div>
      </section>
    </article>
  );
}
