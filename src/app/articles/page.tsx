import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArticleFilter } from '@/components/article-filter';
import { getAllArticles } from '@/lib/articles';

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-8">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8">
            <h1 className="mb-3 font-serif text-4xl font-bold text-foreground">
              全部文章
            </h1>
            <p className="text-muted-foreground">
              共 {articles.length} 篇 · 按时间倒序
            </p>
          </header>
          <ArticleFilter articles={articles} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
