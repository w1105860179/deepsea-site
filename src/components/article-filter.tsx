'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { ArticleMeta } from '@/lib/articles';

const filters = [
  { key: 'all', label: '全部' },
  { key: 'ai', label: 'AI' },
  { key: 'invest', label: '投资' },
  { key: 'thoughts', label: '成长' },
] as const;

const catLabel: Record<string, string> = {
  ai: 'AI',
  invest: '投资',
  thoughts: '成长',
};

export function ArticleFilter({ articles }: { articles: ArticleMeta[] }) {
  const [active, setActive] = useState<string>('all');
  const list =
    active === 'all'
      ? articles
      : articles.filter((a) => a.category === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              active === f.key
                ? 'border-primary/50 bg-primary/10 text-primary'
                : 'border-border/60 text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {list.map((a) => (
          <Link
            key={`${a.category}/${a.slug}`}
            href={`/${a.category}/${a.slug}`}
            className="group flex flex-col rounded-2xl border border-border/60 bg-card/40 p-6 transition hover:border-primary/40 hover:bg-card/70"
          >
            <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground/60">
              <span className="rounded-full border border-border/50 px-2 py-0.5">
                {catLabel[a.category] ?? a.category}
              </span>
              <span>{a.date}</span>
            </div>
            <h3 className="mb-2 leading-snug font-medium text-foreground transition group-hover:text-primary">
              {a.title}
            </h3>
            {a.description && (
              <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground/70">
                {a.description}
              </p>
            )}
            <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground/50">
              <Clock size={12} /> {a.readingTime}
            </div>
          </Link>
        ))}
      </div>

      {list.length === 0 && (
        <div className="py-12 text-center text-muted-foreground/60">暂无文章</div>
      )}
    </div>
  );
}
