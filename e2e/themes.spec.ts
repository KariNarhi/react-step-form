import { expect, test, themeColors, toSuccess } from "./fixtures";

test("full click-through works under this theme", async ({ page }) => {
  await page.goto("/");
  await toSuccess(page);
});

test("theme-color meta matches the theme", async ({ page, themeName }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    themeColors[themeName]
  );
});
