import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleContent } from "@/components/article-content";
import { RouteModal } from "@/components/route-modal";
import { getArticlePath, getPostIds, isArticleId } from "@/lib/posts";

type ArticlePageProps = {
  params: Promise<{ articleId: string }>;
};

type ArticlePageMetadataProps = {
  params: Promise<{ articleId: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostIds().map((articleId) => ({ articleId }));
}

export async function generateMetadata({ params }: ArticlePageMetadataProps): Promise<Metadata> {
  const { articleId } = await params;

  return { title: `Artículo ${articleId}` };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { articleId } = await params;

  if (!isArticleId(articleId)) {
    notFound();
  }

  return (
    <RouteModal label={`Artículo ${articleId}`}>
      <ArticleContent id={articleId} pathname={getArticlePath(articleId)} />
    </RouteModal>
  );
}
