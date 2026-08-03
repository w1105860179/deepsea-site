import { ArticleDetail } from '@/components/article-detail';

export default async function InvestArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleDetail category="invest" slug={slug} categoryLabel="投资" />;
}
