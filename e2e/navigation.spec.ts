import {
  button, expect, fillStep1, fillStep2, headings, heading, person, test, toConfirm
} from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Back keeps values on both steps", async ({ page }) => {
  await toConfirm(page);
  await button(page, "Back").click();
  await expect(page.getByLabel("City")).toHaveValue(person.city);
  await expect(page.getByLabel("Bio")).toHaveValue(person.bio);
  await button(page, "Back").click();
  await expect(page.getByLabel("First Name")).toHaveValue(person.firstName);
  await expect(page.getByLabel("Email")).toHaveValue(person.email);
});

test("Enter submits steps, and Enter in Bio adds a newline", async ({ page }) => {
  await fillStep1(page);
  await page.getByLabel("Email").press("Enter");
  await expect(heading(page, headings.step2)).toBeVisible();
  await fillStep2(page, { bio: "" });
  await page.getByLabel("Bio").focus();
  await page.keyboard.type("one");
  await page.keyboard.press("Enter");
  await page.keyboard.type("two");
  await expect(heading(page, headings.step2)).toBeVisible();
  await expect(page.getByLabel("Bio")).toHaveValue("one\ntwo");
});

test("a keyboard-only run reaches Success", async ({ page }) => {
  await page.getByLabel("First Name").focus();
  await page.keyboard.type("Jane");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Doe");
  await page.keyboard.press("Tab");
  await page.keyboard.type("jane@example.com");
  await page.keyboard.press("Enter");
  await expect(heading(page, headings.step2)).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Helsinki");
  await page.keyboard.press("Enter");
  await expect(heading(page, headings.confirm)).toBeFocused();
  await page.keyboard.press("Tab"); // Back
  await page.keyboard.press("Tab"); // Confirm & Continue
  await page.keyboard.press("Enter");
  await expect(heading(page, headings.success)).toBeVisible();
});

test("double submit ends on step 2 (B2)", async ({ page }) => {
  await fillStep1(page);
  await page.evaluate(() => {
    const form = document.querySelector("form")!;
    form.requestSubmit();
    form.requestSubmit();
  });
  await expect(heading(page, headings.step2)).toBeVisible();
  await page.waitForTimeout(300);
  await expect(heading(page, headings.step2)).toBeVisible();
  await expect(heading(page, headings.confirm)).toHaveCount(0);
});

test("focus lands on each new heading (A1)", async ({ page }) => {
  await expect(page.locator("body")).toBeFocused();
  await fillStep1(page);
  await button(page, "Continue").click();
  await expect(heading(page, headings.step2)).toBeFocused();
  await fillStep2(page);
  await button(page, "Continue").click();
  await expect(heading(page, headings.confirm)).toBeFocused();
  await button(page, "Confirm & Continue").click();
  await expect(heading(page, headings.success)).toBeFocused();
});
