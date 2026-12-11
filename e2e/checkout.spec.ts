import { test, expect } from "@playwright/test";

test.describe("Checkout Flow", () => {
  test("checkout page loads with product details from URL params", async ({ page }) => {
    await page.goto("/checkout?product=Solar+Panel+550W&qty=100&price=45.00");
    
    // Should show the checkout step buttons/indicators
    await expect(page.getByRole("heading", { name: /Shipping Details/i })).toBeVisible({ timeout: 10000 });
  });

  test("checkout page shows product info from query params", async ({ page }) => {
    await page.goto("/checkout?product=Solar+Panel+550W&qty=100&price=45.00");
    
    // Should show the product name somewhere
    await expect(page.getByText(/Solar Panel/i).first()).toBeVisible({ timeout: 10000 });
  });
});
