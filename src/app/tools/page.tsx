import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Calculator, TrendingUp, ArrowRight } from 'lucide-react';

const tools = [
  {
    href: '/tools/calculator',
    icon: Calculator,
    label: '投资计算器',
    desc: '定投回测 + 复利计算，一个工具搞定。基于真实历史数据，回看过去定投会怎样，或规划未来的复利增长。',
  },
];

export default function ToolsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-8">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8">
            <h1 className="mb-3 font-serif text-4xl font-bold text-foreground">
              工具
            </h1>
            <p className="text-muted-foreground">
              自己会用到的小工具，随手搭在这里。
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {tools.map((t) => {
              const Icon = t.icon;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className="group flex flex-col rounded-2xl border border-border/60 bg-card/40 p-6 transition hover:border-primary/40 hover:bg-card/70"
                >
                  <div className="mb-3 text-primary">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 flex items-center gap-2 font-medium text-foreground">
                    {t.label}
                    <ArrowRight
                      size={12}
                      className="text-muted-foreground/30 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2"
                    />
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground/70">
                    {t.desc}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-border/50 bg-card/20 p-8 text-center">
            <p className="text-sm text-muted-foreground/60">
              有想用的小工具？欢迎
              <a
                href="mailto:hi@baiyongqiang.com"
                className="mx-1 text-muted-foreground underline underline-offset-4 transition hover:text-foreground"
              >
                邮件告诉我
              </a>
              。
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
