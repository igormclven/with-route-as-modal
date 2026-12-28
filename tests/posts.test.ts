import { describe, expect, it } from "vitest";

import { getArticlePath, getPostIds, getPostPath, isArticleId } from "@/lib/posts";

describe("post data", () => {
  it("contains the nine demo IDs", () => {
    expect(getPostIds()).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9"]);
  });

  it("builds public post and article paths", () => {
    expect(getPostPath(1)).toBe("/post/1");
    expect(getPostPath("2")).toBe("/post/2");
    expect(getArticlePath(3)).toBe("/article/3");
    expect(getArticlePath("4")).toBe("/article/4");
  });

  it("validates article IDs", () => {
    expect(isArticleId("1")).toBe(true);
    expect(isArticleId("9")).toBe(true);
    expect(isArticleId("10")).toBe(false);
    expect(isArticleId("not-an-article")).toBe(false);
  });
});
