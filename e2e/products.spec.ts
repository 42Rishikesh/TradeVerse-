import { test, expect } from "@playwright/test";

test.describe("Product Discovery", () => {
  test("products page loads with content", async ({ page }) => {
    await page.goto("/products");
    // Wait for page to render content
    await expect(page.locator("main, [class*='container']").first()).toBeVisible({ timeout: 10000 });
  });

  test("products page has interactive elements", async ({ page }) => {
    await page.goto("/products");
    // Should have some links or buttons for products
    await page.waitForLoadState("networkidle");
    const links = await page.locator("a").count();
    expect(links).toBeGreaterThan(3);
  });

  test("product detail page loads from listing", async ({ page }) => {
    await page.goto("/products");

    // Click on the first product link
    const productLink = page.locator("a[href^='/products/']").first();
    await productLink.click();

    // Should navigate to a product detail page
    await expect(page).toHaveURL(/\/products\/.+/);
  });

  test("categories page loads", async ({ page }) => {
    await page.goto("/categories");
    await page.waitForLoadState("networkidle");
    // Page should have content
    const content = await page.textContent("body");
    expect(content?.length).toBeGreaterThan(100);
  });

  test("suppliers page loads", async ({ page }) => {
    await page.goto("/suppliers");
    await page.waitForLoadState("networkidle");
    const content = await page.textContent("body");
    expect(content?.length).toBeGreaterThan(100);
  });
});
