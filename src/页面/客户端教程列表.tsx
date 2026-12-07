import React from 'react';
import tutorials from '../data/tutorials.json';

interface Props {
  platformFilter: string;
  onFilterChange: (pf: string) => void;
}

export function 客户端教程列表({ platformFilter, onFilterChange }: Props) {
  const clientCards = tutorials.filter((t) => t.publishStatus === 'published' && t.category === 'tutorials');
  const platforms = ['全部', 'Windows', 'macOS', 'iOS', 'Android'];
  const filtered = platformFilter === '全部'
    ? clientCards
    : clientCards.filter((c) => Array.isArray((c as { platform?: string[] }).platform) && (c as { platform?: string[] }).platform?.includes(platformFilter));

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">代理客户端下载与配置教程中心</h1>
        <p className="text-sm text-neutral-600">按操作系统筛选主流客户端，点击卡片进入对应配置教程与官方下载。</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {platforms.map((pf) => (
          <button
            key={pf}
            type="button"
            onClick={() => onFilterChange(pf)}
            className={`px-3 py-1 text-xs rounded-sm border transition-colors duration-200 ${
              platformFilter === pf
                ? 'bg-neutral-950 text-white border-neutral-950'
                : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
            }`}
          >
            {pf}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((client) => (
          <a
            key={client.id}
            href={`/tutorials/${client.slug}/`}
            className="border border-neutral-200 p-4 rounded-sm hover:border-neutral-400 transition-colors duration-200 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-neutral-950">{client.name}</span>
                <span className="text-xs text-neutral-500">
                  {((client as { platform?: string[] }).platform ?? []).join(' / ')}
                </span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">{client.description}</p>
            </div>
            <div className="text-xs text-neutral-800">查看配置教程与官方下载 →</div>
          </a>
        ))}
      </div>
    </section>
  );
}
