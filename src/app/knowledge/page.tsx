import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { getArticles } from '@/lib/articles';
import { Clock } from 'lucide-react';

const topics = [
  {
    key: 'ai',
    label: 'AI 探索',
    desc: '大模型、Agent、提示词，以及它们如何改变我们的工作方式。',
    accent: 'text-sky-400',
    border: 'hover:border-sky-400/40',
  },
  {
    key: 'invest',
    label: '投资思考',
    desc: '机会成本、复利、认知偏差——用底层逻辑看钱与决策。',
    accent: 'text-emerald-400',
    border: 'hover:border-emerald-400/40',
  },
  {
    key: 'thoughts',
    label: '终身学习',
    desc: '成长方法论、思维模型，以及如何成为更好的自己。',
    accent: 'text-amber-400',
    border: 'hover:border-amber-400/40',
  },
] as const;

const paths = [
  {
    title: '想了解 AI',
    desc: '从直觉到行动，建立对 AI 的基本认知',
    articles: [
      { category: 'ai', slug: 'what-is-ai', title: '什么是 AI？' },
      { category: 'ai', slug: 'ai-practical-guide', title: 'AI 落地实战手册' },
      { category: 'ai', slug: 'ai-transformation-panorama', title: 'AI 变革全景' },
    ],
  },
  {
    title: '想学投资底层逻辑',
    desc: '先搞懂成本与复利，再谈买卖',
    articles: [
      { category: 'invest', slug: 'opportunity-cost', title: '机会成本' },
      { category: 'invest', slug: 'sunk-cost', title: '沉没成本' },
      { category: 'invest', slug: 'wealth-source', title: '财富的源头' },
    ],
  },
  {
    title: '想提升认知',
    desc: '关于成长、偏见与思维方式的长期练习',
    articles: [
      { category: 'thoughts', slug: 'emotional-stability', title: '情绪稳定的本质' },
      { category: 'thoughts', slug: 'complexity-vs-simplicity', title: '复杂并不等于高级' },
      { category: 'thoughts', slug: 'multi-dimensional-growth', title: '怎么能成长得最快' },
    ],
  },
];

export default function KnowledgeMap() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pb-8 pt-28">
        <div className="mx-auto max-w-5xl">
          <header className="mb-12">
            <h1 className="mb-3 font-serif text-4xl font-bold text-foreground">
              知识地图
            </h1>
            <p className="max-w-2xl text-muted-foreground">
              三块认知拼图，互相连接。挑一个主题深入，或顺着推荐路径读下去。
            </p>
          </header>

          {/* Topics */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {topics.map((t) => {
              const articles = getArticles(t.key);
              return (
                <section
                  key={t.key}
                  className={`flex flex-col rounded-2xl border border-border/60 bg-card/40 p-6 transition ${t.border}`}
                >
                  <Link href={`/${t.key}`} className="mb-1">
                    <h2 className={`font-serif text-xl font-bold ${t.accent}`}>
                      {t.label}
                    </h2>
                  </Link>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {t.desc}
                  </p>
                  <ul className="space-y-2.5">
                    {articles.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/${t.key}/${a.slug}`}
                          className="group flex items-baseline gap-2 text-sm text-foreground/80 transition hover:text-primary"
                        >
                          <span className="text-muted-foreground/40">·</span>
                          <span className="leading-snug">{a.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/${t.key}`}
                    className="mt-5 text-xs text-muted-foreground transition hover:text-foreground"
                  >
                    查看全部 {articles.length} 篇 →
                  </Link>
                </section>
              );
            })}
          </div>

          {/* Reading paths */}
          <div className="mt-16">
            <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
              推荐阅读路径
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {paths.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-border/60 bg-card/40 p-6"
                >
                  <h3 className="mb-1 font-medium text-foreground">{p.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground/70">{p.desc}</p>
                  <ol className="space-y-2.5">
                    {p.articles.map((a, i) => (
                      <li key={a.slug}>
                        <Link
                          href={`/${a.category}/${a.slug}`}
                          className="group flex items-baseline gap-2 text-sm text-foreground/80 transition hover:text-primary"
                        >
                          <span className="text-xs text-primary/60">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="leading-snug">{a.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
