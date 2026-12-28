import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PostCardGrid } from "@/components/post-card-grid";

describe("PostCardGrid", () => {
  it("renders both demo sections", () => {
    render(<PostCardGrid />);

    expect(screen.getByRole("heading", { level: 1, name: "Rutas como modal" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Intercepting Routes" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Dynamic Routes con modal persistente" }),
    ).toBeInTheDocument();
  });

  it("renders nine post links and nine article links", () => {
    render(<PostCardGrid />);

    expect(screen.getAllByRole("link", { name: /Abrir post/ })).toHaveLength(9);
    expect(screen.getAllByRole("link", { name: /Abrir artículo/ })).toHaveLength(9);
  });

  it("points each link at its public route", () => {
    render(<PostCardGrid />);

    expect(screen.getByRole("link", { name: "Abrir post 1" })).toHaveAttribute("href", "/post/1");
    expect(screen.getByRole("link", { name: "Abrir artículo 9" })).toHaveAttribute(
      "href",
      "/article/9",
    );
  });
});
