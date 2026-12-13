import { test, expect } from "@playwright/test";

test.describe("Authentication Flow", () => {
  test("login page loads with form elements", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByPlaceholder("you@company.com")).toBeVisible({ timeout: 10000 });
    await expect(page.getByPlaceholder("••••••••")).toBeVisible();
    await expect(page.getByRole("button", { name: /Sign In/i })).toBeVisible();
  });

  test("register page loads", async ({ page }) => {
    await page.goto("/register");
    // Wait for page content to load
    await expect(page.locator("form, [class*='rounded']").first()).toBeVisible({ timeout: 10000 });
  });

  test("login with valid credentials redirects to dashboard", async ({ page }) => {
    const testEmail = process.env.SEED_BUYER_EMAIL;
    const testPassword = process.env.SEED_BUYER_PASSWORD;
    test.skip(!testEmail || !testPassword, "Requires SEED_BUYER_EMAIL and SEED_BUYER_PASSWORD env vars");

    await page.goto("/login");

    await page.getByPlaceholder("you@company.com").fill(testEmail!);
    await page.getByPlaceholder("••••••••").fill(testPassword!);

    await page.getByRole("button", { name: /Sign In/i }).click();

    // Should redirect to buyer dashboard
    await page.waitForURL("**/buyer", { timeout: 10000 });
    await expect(page).toHaveURL(/buyer/);
  });

  test("login with invalid credentials shows error", async ({ page }) => {
    await page.goto("/login");

    await page.getByPlaceholder("you@company.com").fill("wrong@email.com");
    await page.getByPlaceholder("••••••••").fill("wrongpassword");

    await page.getByRole("button", { name: /Sign In/i }).click();

    // Should show error message
    await expect(page.locator("[class*='red'], [class*='error']").first()).toBeVisible({ timeout: 5000 });
  });

  test("forgot password page loads with OTP verification step", async ({ page }) => {
    await page.goto("/forgot-password");
    await expect(page.getByRole("button", { name: /Send OTP/i })).toBeVisible({ timeout: 10000 });
  });
});
