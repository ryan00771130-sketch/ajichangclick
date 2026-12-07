import React from 'react';
import { TopRecommendedCard, DisclosureBanner, ConversionHook } from '../components/PageChrome';

export interface ChannelArticle {
  slug: string;
  title: string;
  shortAnswer: string;
  steps: string[];
  faq: { q: string; a: string }[];
}

export const CHANNELS: Record<
  'guides' | 'wiki' | 'network' | 'ai' | 'issues',
  { name: string; desc: string; items: ChannelArticle[] }
> = {
  guides: {
    name: '选购指南',
    desc: '从零开始选机场：硬指标、流量估算、月付试错与防跑路清单。',
    items: [
      {
        slug: 'how-to-choose',
        title: '机场怎么选：五个硬指标与付款前检查清单',
        shortAnswer: '优先看五件事：能否月付、线路类型（IPLC/IEPL 优先）、流量倍率、设备数限制、通用客户端支持。',
        steps: ['确定每月实际流量需求（日常 100GB、4K 视频 300GB+）', '新品牌一律先月付测试晚高峰', '核对主力节点是否为 1x 倍率', '确认支持 Clash / Shadowrocket'],
        faq: [{ q: '第一次买选月付还是年付？', a: '一律建议先月付体验 1–2 周晚高峰，确认稳定后再考虑季付或年付。' }],
      },
      {
        slug: 'avoid-scams',
        title: '避坑与防跑路：买机场最常见的五个坑',
        shortAnswer: '警惕低价年付大流量、只支持自家魔改客户端、高倍率节点虚标流量、以及无明确退款说明。',
        steps: ['拒绝超低价年付诱惑', '不轻信无时间水印的测速截图', '保留备用按量包或第二家月付'],
        faq: [{ q: '怎么降低跑路损失？', a: '单次充值不超过一个月预算，主力+备用搭配使用。' }],
      },
    ],
  },
  wiki: {
    name: '知识库',
    desc: '订阅链接、节点倍率、TUN 模式与代理协议基础词条。',
    items: [
      {
        slug: 'subscription',
        title: '机场订阅链接是什么：原理、格式与泄露处理',
        shortAnswer: '订阅链接是一条会返回节点清单的网址，等同于账号密码，泄露后需立即在官网后台重置。',
        steps: ['在官网复制订阅地址', '导入 Clash Verge Rev 或 Shadowrocket', '定期点击更新订阅同步新节点', '若泄露立即后台重置订阅'],
        faq: [{ q: '订阅更新失败怎么办？', a: '检查本地时间是否准确、关闭其他代理后重试，或切换备用订阅域名。' }],
      },
      {
        slug: 'traffic-multiplier',
        title: '流量倍率是什么意思：为什么 100GB 只够用 50GB？',
        shortAnswer: '如果某节点标注 2x 倍率，消耗 1GB 实际流量会扣除 2GB 套餐额度；选套餐时务必确认主力节点为 1x。',
        steps: ['在节点列表查看倍率标识（如 1x、2x、0.5x）', '日常优先使用 1x 节点', '高倍率节点仅在必要时临时切换'],
        faq: [{ q: '全节点 1x 倍率有什么优势？', a: '套餐标注多少流量就能实打实用多少，不存在隐形扣费。' }],
      },
    ],
  },
  network: {
    name: '线路与节点',
    desc: 'IEPL、IPLC、BGP 中转与原生 IP 线路原理解析。',
    items: [
      {
        slug: 'iepl',
        title: 'IEPL / IPLC 专线是什么：原理与晚高峰表现',
        shortAnswer: 'IPLC/IEPL 是内网跨境专线，数据不走拥堵的公网国际出口，晚高峰丢包率显著低于普通中转与直连。',
        steps: ['识别国内 BGP 入口 + 跨境专线段', '晚高峰 20:00–23:00 实测网页与视频首屏', '避免单次测速唯带宽论'],
        faq: [{ q: '专线一定比中转好吗？', a: '晚高峰稳定性通常更好，但仍取决于上游带宽是否超售。' }],
      },
      {
        slug: 'native-ip',
        title: '原生 IP 与解锁：流媒体与 AI 工具看什么节点',
        shortAnswer: '流媒体与 AI 风控看重出口 IP 纯净度与归属地，建议固定单一低风控地区节点使用。',
        steps: ['为 AI 工具固定美国/日本/新加坡节点', '避免频繁切换不同国家出口', '配合分流规则减少验证码'],
        faq: [{ q: '为什么香港节点打不开 ChatGPT？', a: '部分平台对香港地区限制访问，需切换至美国、日本或新加坡等支持地区。' }],
      },
    ],
  },
  ai: {
    name: 'AI 工具专题',
    desc: 'ChatGPT、Claude、Gemini、Cursor 网络设置与防封号分流指南。',
    items: [
      {
        slug: 'chatgpt',
        title: 'ChatGPT 网络设置：地区、固定出口与分流规则',
        shortAnswer: '配好三件事：选官方支持地区（美/日/新）、固定单一节点不乱跳、把 OpenAI 相关域名放进同一策略组。',
        steps: ['避开香港等受限地区', '在客户端为 OpenAI 策略组绑定固定节点', '开启 TUN 模式确保桌面端/终端走代理'],
        faq: [{ q: '频繁弹验证码怎么办？', a: '说明当前节点共享人数多或 IP 被污染，建议切换冷门地区或高净值专线节点。' }],
      },
      {
        slug: 'claude',
        title: 'Claude 与 Cursor 网络设置：固定出口与终端代理',
        shortAnswer: 'Claude 对出口 IP 稳定性要求极高，切忌自动测速频繁切换节点，建议绑定固定美国或日本节点。',
        steps: ['策略组选择手动固定节点而非自动切换', '终端工具配置 HTTP/SOCKS5 环境变量或开启 TUN', '保持同一账号长期使用同一地区'],
        faq: [{ q: '为什么网页能用但 Cursor 报错？', a: '未开启 TUN 模式时部分桌面/终端流量不走系统代理，开启 TUN 即可。' }],
      },
    ],
  },
  issues: {
    name: '故障排错',
    desc: '机场连不上、订阅更新失败、节点超时与晚高峰卡顿六层排查。',
    items: [
      {
        slug: 'cannot-connect',
        title: '机场连不上怎么办：从账号到机场侧六层排查',
        shortAnswer: '按“账号套餐 → 订阅 → 节点 → 本机设置 → 本地网络 → 机场侧”六层顺序排查，90% 问题在前四层解决。',
        steps: ['核对套餐是否到期或流量耗尽', '更新订阅拉取最新节点', '检查系统时间是否准确（误差需在 1 分钟内）', '关闭杀毒软件或其它冲突代理'],
        faq: [{ q: '全部节点超时怎么办？', a: '先校准系统时间并更新订阅，若仍超时尝试切换手机热点排除本地宽带拦截。' }],
      },
      {
        slug: 'slow-speed',
        title: '速度慢、晚高峰卡顿怎么排查',
        shortAnswer: '先排查本地 Wi-Fi 与分流模式（Rule vs Global），再测试不同地区入口节点，避开高负载节点。',
        steps: ['使用规则模式（Rule）避免国内流量绕路', '切换同地区不同编号的节点', '晚高峰优先选择 IPLC/IEPL 专线节点'],
        faq: [{ q: '白天很快晚上卡正常吗？', a: '普通公网中转晚高峰易拥堵，如频繁卡顿建议升级全专线机场。' }],
      },
    ],
  },
};

export function 长尾频道({
  channelKey,
  slug,
  copiedCode,
  onCopy,
}: {
  channelKey: 'guides' | 'wiki' | 'network' | 'ai' | 'issues';
  slug?: string;
  copiedCode: string | null;
  onCopy: (code: string) => void;
}) {
  const ch = CHANNELS[channelKey];
  const article = slug ? ch.items.find((i) => i.slug === slug) : null;

  if (article) {
    return (
      <div className="space-y-10 max-w-4xl">
        <header className="space-y-3 border-b border-neutral-200 pb-6">
          <div className="text-xs text-neutral-500">
            <a href="/" className="hover:underline">首页</a> / <a href={`/${channelKey}/`} className="hover:underline">{ch.name}</a> / {article.title}
          </div>
          <h1 className="text-3xl font-semibold text-neutral-950">{article.title}</h1>
          <p className="text-sm text-neutral-700 leading-relaxed">
            <strong>先说结论：</strong>{article.shortAnswer}
          </p>
        </header>

        <TopRecommendedCard copiedCode={copiedCode} onCopy={onCopy} />

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-950">操作与排查步骤</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-700">
            {article.steps.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-950">常见误区与注意事项</h2>
          <div className="border border-neutral-200 rounded-sm p-4 text-xs text-neutral-700 space-y-2 leading-relaxed">
            <p>1. <strong>不要只看单次测速截图</strong>：不同地区、宽带运营商（电信/联通/移动）与晚高峰时段差异极大，建议先月付实测。</p>
            <p>2. <strong>核对流量倍率与设备数</strong>：部分低价节点存在 2x–5x 倍率，实际可用流量会缩水；多设备用户优先选不限设备品牌。</p>
            <p>3. <strong>保留备用方案</strong>：主力之外建议搭配一份按量付费或低价月付作为备用，避免单一线路波动影响工作。</p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-950">常见问题</h2>
          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
            {article.faq.map((f, idx) => (
              <div key={idx} className="py-4 space-y-1">
                <h3 className="font-medium text-neutral-950">{f.q}</h3>
                <p className="text-xs text-neutral-600">{f.a}</p>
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
          <a href="/" className="hover:underline">首页</a> / {ch.name}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">{ch.name}</h1>
        <p className="text-sm text-neutral-600">{ch.desc}</p>
      </header>

      <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
        {ch.items.map((item) => (
          <a key={item.slug} href={`/${channelKey}/${item.slug}/`} className="py-5 block hover:bg-neutral-50/60 space-y-1.5">
            <h2 className="text-base font-semibold text-neutral-950 hover:underline">{item.title}</h2>
            <p className="text-xs text-neutral-600">{item.shortAnswer}</p>
          </a>
        ))}
      </div>

      <DisclosureBanner />
      <ConversionHook />
    </div>
  );
}
