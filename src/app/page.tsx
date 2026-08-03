import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { getAllArticles } from '@/lib/articles';
import { Brain, TrendingUp, BookOpen, Calculator, Clock, ArrowRight } from 'lucide-react';

const features = [
  {
    href: '/ai',
    label: 'AI 探索',
    desc: '把大模型、Agent、提示词讲成人话',
    icon: Brain,
  },
  {
    href: '/invest',
    label: '投资思考',
    desc: '机会成本、复利与认知偏差',
    icon: TrendingUp,
  },
  {
    href: '/thoughts',
    label: '终身学习',
    desc: '成长方法论与思维模型',
    icon: BookOpen,
  },
  {
    href: '/tools',
    label: '实用工具',
    desc: '定投回测与复利计算器',
    icon: Calculator,
  },
];

const catLabel: Record<string, string> = {
  ai: 'AI',
  invest: '投资',
  thoughts: '成长',
};

export default function Home() {
  const articles = getAllArticles().slice(0, 6);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="px-6 pb-16 pt-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium tracking-widest text-primary">
              AI · 投资 · 成长
            </p>
            <h1 className="mb-6 font-serif text-5xl font-bold text-foreground md:text-6xl">
              深海
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              一个人的知识资产系统。把复杂的 AI、投资与成长讲明白，帮普通人建立可复用的认知框架。
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href="/articles"
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                浏览全部文章
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-border px-6 py-2.5 text-sm text-foreground transition hover:bg-muted/50"
              >
                关于我
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="px-6 py-12">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.href}
                  href={f.href}
                  className="group rounded-2xl border border-border/60 bg-card/40 p-6 transition hover:border-primary/40 hover:bg-card/70"
                >
                  <div className="mb-3 text-primary">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-1.5 font-medium text-foreground">{f.label}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Latest */}
        <section className="px-6 py-12">
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-foreground">最新文章</h2>
              <Link
                href="/articles"
                className="text-sm text-muted-foreground transition hover:text-foreground"
              >
                查看全部 →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {articles.map((a) => (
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
