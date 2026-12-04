import { button, expect, fillStep1, headings, heading, test, toStep2 } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("empty step 1 shows three errors", async ({ page }) => {
  await button(page, "Continue").click();
  await expect(page.getByText("First name is required")).toBeVisible();
  await expect(page.getByText("Last name is required")).toBeVisible();
  await expect(page.getByText("Email is required")).toBeVisible();
  await expect(heading(page, headings.step1)).toBeVisible();
});

test("invalid email is rejected", async ({ page }) => {
  await fillStep1(page, { email: "not-an-email" });
  await button(page, "Continue").click();
  await expect(page.getByText("Enter a valid email address")).toBeVisible();
  await expect(heading(page, headings.step1)).toBeVisible();
});

test("whitespace-only first name is rejected", async ({ page }) => {
  await fillStep1(page, { firstName: "   " });
  await button(page, "Continue").click();
  await expect(page.getByText("First name is required")).toBeVisible();
});

test("whitespace-only city is rejected", async ({ page }) => {
  await toStep2(page);
  await page.getByLabel("City").fill("   ");
  await button(page, "Continue").click();
  await expect(page.getByText("City is required")).toBeVisible();
  await expect(heading(page, headings.step2)).toBeVisible();
});

test("the first invalid field gets focus", async ({ page }) => {
  await page.getByLabel("First Name").fill("Jane");
  await button(page, "Continue").click();
  await expect(page.getByLabel("Last Name")).toBeFocused();
});

test("an error appears on blur", async ({ page }) => {
  await page.getByLabel("First Name").focus();
  await page.getByLabel("Last Name").focus();
  await expect(page.getByText("First name is required")).toBeVisible();
});
