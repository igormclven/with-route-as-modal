import { notFound } from "next/navigation";

import { PostContent } from "@/components/post-content";
import { RouteModal } from "@/components/route-modal";
import { getPostPath } from "@/lib/posts";

type PostModalPageProps = {
  params: Promise<{ postId: string }>;
};

export default async function PostModalPage({ params }: PostModalPageProps) {
  const { postId } = await params;

  if (!postId) {
    notFound();
  }

  return (
    <RouteModal label={`Post ${postId}`} returnToPrevious>
      <PostContent id={postId} pathname={getPostPath(postId)} />
    </RouteModal>
  );
}
