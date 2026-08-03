import { ArticleDetail } from '@/components/article-detail';

export default async function AiArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleDetail category="ai" slug={slug} categoryLabel="AI" />;
}
