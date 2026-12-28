import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ArticleContent } from "@/components/article-content";
import { PostContent } from "@/components/post-content";

describe("route content", () => {
  it("renders a post with its ID and pathname", () => {
    render(<PostContent id="1" pathname="/post/1" />);

    expect(screen.getByRole("heading", { name: "Post 1" })).toBeInTheDocument();
    expect(screen.getByText("/post/1")).toBeInTheDocument();
  });

  it("renders an article with its ID and pathname", () => {
    render(<ArticleContent id="9" pathname="/article/9" />);

    expect(screen.getByRole("heading", { name: "Artículo 9" })).toBeInTheDocument();
    expect(screen.getByText("/article/9")).toBeInTheDocument();
  });
});
