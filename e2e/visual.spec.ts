import type { Page } from "@playwright/test";
import {
  button, expect, fillStep1, headings, heading, test, toConfirm, toStep2, toSuccess,
  waitForFonts
} from "./fixtures";

const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 400, height: 860 }
];

async function settle(page: Page) {
  await waitForFonts(page);
  expect(
    await page.evaluate(() => document.fonts.check('1em "Bebas Neue"'))
  ).toBe(true);
  await page.mouse.move(0, 0);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
}

for (const vp of viewports) {
  test.describe(vp.name, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/");
      await expect(heading(page, headings.step1)).toBeVisible();
    });

    test("step 1", async ({ page }) => {
      await settle(page);
      await expect(page).toHaveScreenshot(`step1-${vp.name}.png`);
    });

    test("step 1 with errors", async ({ page }) => {
      await button(page, "Continue").click();
      await expect(page.getByText("First name is required")).toBeVisible();
      // Focus on the first invalid field is deliberate here; blur it so the
      // glow is not captured.
      await expect(page.getByLabel("First Name")).toBeFocused();
      await settle(page);
      await expect(page).toHaveScreenshot(`step1-errors-${vp.name}.png`);
    });

    test("step 2", async ({ page }) => {
      await fillStep1(page);
      await toStep2(page);
      await settle(page);
      await expect(page).toHaveScreenshot(`step2-${vp.name}.png`);
    });

    test("confirm", async ({ page }) => {
      await toConfirm(page);
      await settle(page);
      await expect(page).toHaveScreenshot(`confirm-${vp.name}.png`);
    });

    test("success", async ({ page }) => {
      await toSuccess(page);
      await settle(page);
      await expect(page).toHaveScreenshot(`success-${vp.name}.png`);
    });
  });
}
