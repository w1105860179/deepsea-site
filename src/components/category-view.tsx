import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { getArticles } from '@/lib/articles';
import { Clock } from 'lucide-react';

export function CategoryView({
  category,
  title,
  subtitle,
}: {
  category: string;
  title: string;
  subtitle: string;
}) {
  const articles = getArticles(category);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-8">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8">
            <h1 className="mb-3 font-serif text-4xl font-bold text-foreground">
              {title}
            </h1>
            <p className="text-muted-foreground">{subtitle}</p>
          </header>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/${category}/${a.slug}`}
                className="group flex flex-col rounded-2xl border border-border/60 bg-card/40 p-6 transition hover:border-primary/40 hover:bg-card/70"
              >
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground/60">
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

          {articles.length === 0 && (
            <div className="py-12 text-center text-muted-foreground/60">
              暂无文章
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
