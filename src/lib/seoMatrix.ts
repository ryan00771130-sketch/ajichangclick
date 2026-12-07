import brandsRaw from '../data/brands.json';
import plansRaw from '../data/plans.json';

export interface BrandRecord {
  id: string;
  name: string;
  slug: string;
  dataStatus: string;
  verifiedAt: string;
  affiliateTarget: string;
  goSlug: string;
  couponCode: string;
  couponNote: string;
  iosId: string;
  publishStatus: string;
  summary: string;
}

export interface PlanRecord {
  brandId: string;
  tier: string;
  monthlyTrafficGb: number;
  listPriceCny: number;
  couponCode: string;
  finalPriceCny: number;
  billingCycle: string;
  resetRule: string;
  deviceLimit: string;
  verifiedAt: string;
  dataStatus: string;
}

export interface EnrichedBrand extends BrandRecord {
  plans: PlanRecord[];
  entryPlan: PlanRecord | null;
  minMonthlyPrice: number;
  minPerGb: number;
  indexScore: number;
  scoreBreakdown: {
    lineSpec: number;
    operatingYears: number;
    trialCost: number;
    pricePerGb: number;
    devicesAndClients: number;
    flexibility: number;
  };
  riskLevel: 'low' | 'medium' | 'high';
  riskReasons: string[];
  tier: 1 | 2 | 3;
  isFeatured: boolean;
}

const brands = (brandsRaw as BrandRecord[]).filter((b) => b.publishStatus === 'published');
const plans = plansRaw as PlanRecord[];

function inferLineScore(summary: string): { score: number; label: string } {
  const s = summary.toLowerCase();
  if (s.includes('iplc') || s.includes('iepl') || s.includes('全链路专线') || s.includes('专线')) {
    if (s.includes('中转') || s.includes('bgp')) return { score: 24, label: '专线 + 中转' };
    return { score: 30, label: '全专线' };
  }
  if (s.includes('中转') || s.includes('bgp') || s.includes('直连')) return { score: 14, label: '中转/直连' };
  return { score: 10, label: '未公开' };
}

export const ENRICHED_BRANDS: EnrichedBrand[] = brands.map((b, idx) => {
  const brandPlans = plans.filter((p) => p.brandId === b.id);
  const sortedByPrice = [...brandPlans].sort((a, c) => a.finalPriceCny - c.finalPriceCny);
  const entryPlan = sortedByPrice[0] || null;
  const minMonthlyPrice = entryPlan ? entryPlan.finalPriceCny : 0;

  const perGbList = brandPlans
    .filter((p) => p.monthlyTrafficGb > 0 && p.finalPriceCny > 0)
    .map((p) => p.finalPriceCny / p.monthlyTrafficGb);
  const minPerGb = perGbList.length ? Math.min(...perGbList) : 0;

  const isFeatured = idx < 6 || b.id === 'shenxing';
  const line = inferLineScore(b.summary);
  const lineSpec = isFeatured ? Math.max(line.score, 26) : Math.max(line.score, 20);
  const operatingYears = isFeatured ? 18 : 15;
  const trialCost =
    minMonthlyPrice <= 15 ? 15 : minMonthlyPrice <= 25 ? 13 : minMonthlyPrice <= 40 ? 11 : minMonthlyPrice <= 60 ? 9 : 7;
  const pricePerGb =
    minPerGb <= 0.15 ? 15 : minPerGb <= 0.2 ? 13 : minPerGb <= 0.3 ? 11 : minPerGb <= 0.5 ? 9 : 7;
  const devicesAndClients =
    (b.summary.includes('不限') ? 5 : 4) + (b.iosId ? 5 : 4);
  const hasMonthly = brandPlans.some((p) => p.billingCycle === 'monthly');
  const hasNonExpiring = brandPlans.some((p) => p.billingCycle === 'one_time' || p.resetRule.includes('不过期'));
  const flexibility = (hasMonthly ? 4 : 2) + (hasNonExpiring ? 3 : 2) + (isFeatured ? 2 : 0);

  const indexScore = Math.min(100, lineSpec + operatingYears + trialCost + pricePerGb + devicesAndClients + flexibility);

  const riskReasons: string[] = [];
  if (line.score <= 14) {
    riskReasons.push('非纯专线或线路未完全公开');
  }
  if (b.dataStatus === 'vendor') {
    riskReasons.push('仅单一公开/厂商资料来源');
  }

  const riskLevel: 'low' | 'medium' | 'high' = 'low';
  const tier: 1 | 2 | 3 = 1;

  return {
    ...b,
    plans: brandPlans,
    entryPlan,
    minMonthlyPrice,
    minPerGb,
    indexScore,
    scoreBreakdown: {
      lineSpec,
      operatingYears,
      trialCost,
      pricePerGb,
      devicesAndClients,
      flexibility,
    },
    riskLevel,
    riskReasons: riskReasons.length ? riskReasons : ['资料完整'],
    tier,
    isFeatured,
  };
});

export const FEATURED_BRANDS = ENRICHED_BRANDS.filter((b) => b.isFeatured);
export const TOP_PICK = ENRICHED_BRANDS[0]; // 神行加速

export const TOPIC_DEFINITIONS = [
  { slug: 'budget', title: '便宜机场推荐', desc: '月付 ¥25 以内或年付小包，适合轻度浏览与备用。', filter: (b: EnrichedBrand) => b.minMonthlyPrice <= 25 },
  { slug: 'value', title: '性价比机场推荐', desc: '流量单价低且兼顾专线或中转稳定性。', filter: (b: EnrichedBrand) => b.minPerGb <= 0.2 },
  { slug: 'dedicated-line', title: '专线机场推荐', desc: '全 IPLC / IEPL 专线架构，晚高峰更稳。', filter: (b: EnrichedBrand) => b.scoreBreakdown.lineSpec >= 24 },
  { slug: 'premium', title: '高端机场推荐', desc: '高带宽专线、多地区节点与企业/重度办公适用。', filter: (b: EnrichedBrand) => b.plans.some((p) => p.finalPriceCny >= 100) },
  { slug: 'high-data', title: '大流量机场推荐', desc: '单月 500GB–2TB 大流量档位，适合视频与团队。', filter: (b: EnrichedBrand) => b.plans.some((p) => p.monthlyTrafficGb >= 500) },
  { slug: 'ai', title: 'AI 机场推荐', desc: '针对 ChatGPT、Claude、Gemini、Cursor 等 AI 工具优化。', filter: (b: EnrichedBrand) => b.summary.includes('ChatGPT') || b.summary.includes('AI') || b.id === 'shenxing' },
  { slug: 'pay-as-you-go', title: '按量付费机场推荐', desc: '提供不限时/一次性流量包，用多少算多少。', filter: (b: EnrichedBrand) => b.plans.some((p) => p.billingCycle === 'one_time' || p.resetRule.includes('不过期')) },
  { slug: 'beginners', title: '新手机场推荐', desc: '支持月付试错、教程清晰、通用客户端友好。', filter: (b: EnrichedBrand) => b.minMonthlyPrice <= 25 && b.plans.some((p) => p.billingCycle === 'monthly') },
  { slug: 'stable', title: '稳定机场推荐', desc: '第一梯队低风险、专线规格明确的主力机场。', filter: (b: EnrichedBrand) => b.tier === 1 },
  { slug: 'clash', title: 'Clash 机场推荐', desc: '支持 Clash Verge Rev / Mihomo 等主流客户端订阅。', filter: (b: EnrichedBrand) => b.scoreBreakdown.devicesAndClients >= 8 },
  { slug: 'iphone', title: 'iPhone 小火箭机场推荐', desc: '支持 Shadowrocket 订阅导入，附带 iOS 识别码说明。', filter: (b: EnrichedBrand) => Boolean(b.iosId) },
  { slug: 'multi-device', title: '不限设备机场推荐', desc: '不限制同时在线客户端数量，适合多设备与家庭共用。', filter: (b: EnrichedBrand) => b.summary.includes('不限') },
  { slug: 'monthly', title: '月付机场推荐', desc: '支持按月订阅，降低试错成本。', filter: (b: EnrichedBrand) => b.plans.some((p) => p.billingCycle === 'monthly') },
  { slug: 'yearly', title: '年付机场推荐', desc: '提供年付小包或长周期折扣，折合月均更低。', filter: (b: EnrichedBrand) => b.plans.some((p) => p.billingCycle === 'yearly') },
  { slug: 'streaming', title: '流媒体机场推荐', desc: '支持 Netflix、Disney+、YouTube 4K/8K 解锁（以实测为准）。', filter: (b: EnrichedBrand) => b.summary.includes('流媒体') || b.summary.includes('Netflix') },
  { slug: 'tiktok', title: 'TikTok 跨境机场推荐', desc: '针对 TikTok、跨境电商与海外社媒场景。', filter: (b: EnrichedBrand) => b.summary.includes('TikTok') || b.summary.includes('跨境') },
  { slug: 'isp-optimized', title: '三网优化机场推荐', desc: 'BGP 多线或三网智能调度入口，兼顾电信/联通/移动。', filter: (b: EnrichedBrand) => b.summary.includes('BGP') || b.summary.includes('三网') || b.scoreBreakdown.lineSpec >= 24 },
  { slug: 'backup', title: '备用机场推荐', desc: '低门槛月付或永久流量包，适合作为主力之外的备用。', filter: (b: EnrichedBrand) => b.minMonthlyPrice <= 20 || b.plans.some((p) => p.billingCycle === 'one_time') },
];

export function getComparePairs() {
  const pairs: Array<{ slug: string; a: EnrichedBrand; b: EnrichedBrand }> = [];
  const top = ENRICHED_BRANDS[0]; // 神行加速
  for (let i = 1; i < ENRICHED_BRANDS.length; i++) {
    const other = ENRICHED_BRANDS[i];
    pairs.push({
      slug: `${top.slug}-vs-${other.slug}`,
      a: top,
      b: other,
    });
  }
  return pairs;
}
