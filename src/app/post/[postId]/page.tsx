import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostContent } from "@/components/post-content";
import { getPostPath } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ postId: string }>;
};

type PostPageMetadataProps = {
  params: Promise<{ postId: string }>;
};

export async function generateMetadata({ params }: PostPageMetadataProps): Promise<Metadata> {
  const { postId } = await params;

  return { title: `Post ${postId}` };
}

export default async function PostPage({ params }: PostPageProps) {
  const { postId } = await params;

  if (!postId) {
    notFound();
  }

  return (
    <main>
      <PostContent id={postId} pathname={getPostPath(postId)} />
    </main>
  );
}
