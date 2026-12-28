import { expect, test } from "@playwright/test";

test("renders both route grids without runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: "Rutas como modal" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Abrir post/ })).toHaveCount(9);
  await expect(page.getByRole("link", { name: /Abrir artículo/ })).toHaveCount(9);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("intercepts post navigation and opens an accessible modal", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Abrir post 1" }).click();

  await expect(page).toHaveURL(/\/post\/1$/);
  await expect(page.getByRole("dialog", { name: "Post 1" })).toBeVisible();
  await expect(page.locator("#app-content")).toContainText("Rutas como modal");
  await expect(page.getByRole("dialog", { name: "Post 1" })).toBeFocused();

  await page.getByRole("button", { name: "Cerrar modal" }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("closes the post modal with Escape", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Abrir post 2" }).click();
  await expect(page.getByRole("dialog", { name: "Post 2" })).toBeVisible();

  await page.keyboard.press("Escape");

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("closes the post modal when the overlay is clicked", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Abrir post 3" }).click();
  const dialog = page.getByRole("dialog", { name: "Post 3" });
  await expect(dialog).toBeVisible();

  await dialog.locator("..").click({ position: { x: 8, y: 8 } });

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("renders a full page for direct and reloaded post URLs", async ({ page }) => {
  const response = await page.goto("/post/1");

  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Post 1" })).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.reload();

  await expect(page.getByRole("heading", { name: "Post 1" })).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("restores the grid with browser back after opening a post", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Abrir post 4" }).click();
  await expect(page.getByRole("dialog", { name: "Post 4" })).toBeVisible();

  await page.goBack();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1, name: "Rutas como modal" })).toBeVisible();
});

test("keeps article routes inside a modal after reloading", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Abrir artículo 1" }).click();

  await expect(page).toHaveURL(/\/article\/1$/);
  await expect(page.getByRole("dialog", { name: "Artículo 1" })).toBeVisible();

  await page.reload();

  await expect(page.getByRole("dialog", { name: "Artículo 1" })).toBeVisible();
  await page.getByRole("button", { name: "Cerrar modal" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("returns 404 for an unknown article", async ({ page }) => {
  const response = await page.goto("/article/999");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "No encontramos esta ruta" })).toBeVisible();
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );

  expect(hasOverflow).toBe(false);
});
