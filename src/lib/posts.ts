export const postIds = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export type PostId = (typeof postIds)[number];

export function getPostIds(): string[] {
  return postIds.map(String);
}

export function getPostPath(id: number | string): string {
  return `/post/${id}`;
}

export function getArticlePath(id: number | string): string {
  return `/article/${id}`;
}

export function isArticleId(value: string): boolean {
  return postIds.some((id) => String(id) === value);
}
