import React from 'react';
import posts from '../data/posts.json';
import tutorials from '../data/tutorials.json';

export function 动态() {
  const publishedPosts = posts.filter((p) => p.publishStatus === 'published');
  const publishedTutorials = tutorials.filter((t) => t.publishStatus === 'published');

  const feed = [
    ...publishedPosts.map((p) => ({
      id: p.id,
      date: p.dateModified,
      tag: '机场解析',
      title: p.title.split('｜')[0],
      href: `/posts/${p.slug}/`
    })),
    ...publishedTutorials.map((t) => ({
      id: t.id,
      date: t.dateModified,
      tag: t.category === 'tools' ? '工具教程' : '客户端教程',
      title: t.title.split('｜')[0],
      href: `/tutorials/${t.slug}/`
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">全站更新动态与变更日志</h1>
      <p className="text-sm text-neutral-600">按最新更新时间倒序排列，汇总全站文章发布、内容修订与套餐规则变更。</p>
      <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
        {feed.map((item) => (
          <li key={item.id} className="py-3 flex items-baseline justify-between gap-4">
            <div className="space-x-2 min-w-0">
              <span className="text-xs text-neutral-400 shrink-0">{item.date.slice(0, 10)}</span>
              <span className="text-xs text-neutral-500 border border-neutral-200 px-1.5 py-0.5 rounded-sm shrink-0">
                {item.tag}
              </span>
              <a href={item.href} className="text-neutral-900 hover:underline">
                {item.title}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
