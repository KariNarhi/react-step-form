import AxeBuilder from "@axe-core/playwright";
import type { Page, TestInfo } from "@playwright/test";
import {
  button, expect, headings, heading, test, toConfirm, toStep2, toSuccess
} from "./fixtures";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function scan(page: Page, testInfo: TestInfo, name: string) {
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  await testInfo.attach(`axe-${name}`, {
    body: JSON.stringify(results, null, 2),
    contentType: "application/json"
  });
  expect(results.violations).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(heading(page, headings.step1)).toBeVisible();
});

test("step 1", async ({ page }, testInfo) => {
  await scan(page, testInfo, "step1");
});

test("step 1 with errors", async ({ page }, testInfo) => {
  await button(page, "Continue").click();
  await expect(page.getByText("First name is required")).toBeVisible();
  await scan(page, testInfo, "step1-errors");
});

test("step 2", async ({ page }, testInfo) => {
  await toStep2(page);
  await scan(page, testInfo, "step2");
});

test("confirm", async ({ page }, testInfo) => {
  await toConfirm(page);
  await scan(page, testInfo, "confirm");
});

test("success", async ({ page }, testInfo) => {
  await toSuccess(page);
  await scan(page, testInfo, "success");
});

test("best-practice scan reports landmarks and h1 as annotations", async ({ page }, testInfo) => {
  const results = await new AxeBuilder({ page })
    .withRules(["landmark-one-main", "page-has-heading-one", "region"])
    .analyze();
  for (const v of results.violations) {
    testInfo.annotations.push({ type: "best-practice", description: `${v.id}: ${v.help}` });
  }
  // The app has a main landmark and one h1 (A2), so these should be clean.
  expect(results.violations.map(v => v.id)).toEqual([]);
});
