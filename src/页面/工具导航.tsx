import React from 'react';
import tutorials from '../data/tutorials.json';

export function 工具导航() {
  const toolCards = tutorials.filter((t) => t.publishStatus === 'published' && t.category === 'tools');

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">网络测速、IP 纯净度与诊断工具导航</h1>
        <p className="text-sm text-neutral-600">点击任意工具卡片进入详细使用教程，内附官方网站或下载地址。</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {toolCards.map((tool) => (
          <a
            key={tool.id}
            href={`/tutorials/${tool.slug}/`}
            className="border border-neutral-200 p-4 rounded-sm hover:border-neutral-400 transition-colors duration-200 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="font-medium text-sm text-neutral-950">{tool.name}</div>
              <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">{tool.description}</p>
            </div>
            <div className="text-xs text-neutral-800">查看使用教程与官方入口 →</div>
          </a>
        ))}
      </div>
    </section>
  );
}
