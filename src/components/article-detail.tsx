import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { MarkdownContent } from '@/components/markdown-content';
import { getArticle, getRelatedArticles } from '@/lib/articles';
import { ArrowLeft, Clock, Home } from 'lucide-react';

export function ArticleDetail({
  category,
  slug,
  categoryLabel,
}: {
  category: string;
  slug: string;
  categoryLabel: string;
}) {
  const article = getArticle(category, slug);
  if (!article) notFound();

  const related = getRelatedArticles(category, slug, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-20">
        <article className="mx-auto max-w-3xl">
          <nav className="mb-8 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link
              href="/"
              className="flex items-center gap-1 transition hover:text-foreground"
            >
              <Home size={13} /> 首页
            </Link>
            <span className="text-muted-foreground/30">/</span>
            <Link
              href={`/${category}`}
              className="transition hover:text-foreground"
            >
              {categoryLabel}
            </Link>
          </nav>

          <div className="mb-3">
            <span className="rounded-full border border-border/50 px-2 py-0.5 text-[10px] text-muted-foreground/60">
              {categoryLabel}
            </span>
          </div>

          <h1 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
            {article.title}
          </h1>
          {article.description && (
            <p className="mb-4 text-muted-foreground/70">{article.description}</p>
          )}
          <div className="mb-10 flex items-center gap-4 text-xs text-muted-foreground/40">
            {article.date && <span>{article.date}</span>}
            <span className="inline-flex items-center gap-1">
              <Clock size={12} /> {article.readingTime}
            </span>
          </div>

          <MarkdownContent content={article.content} />
        </article>

        {related.length > 0 && (
          <section className="mx-auto mt-16 max-w-3xl border-t border-border/30 pt-10">
            <h2 className="mb-5 text-sm font-medium text-foreground">相关文章</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${category}/${item.slug}`}
                  className="group flex flex-col rounded-2xl border border-border/60 bg-card/40 p-5 transition hover:border-primary/40 hover:bg-card/70"
                >
                  <h3 className="mb-1 leading-snug font-medium text-foreground transition group-hover:text-primary">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="line-clamp-1 text-xs text-muted-foreground/60">
                      {item.description}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mx-auto mt-10 max-w-3xl">
          <Link
            href={`/${category}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft size={14} /> 返回 {categoryLabel}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
