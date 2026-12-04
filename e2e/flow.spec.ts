import {
  button, expect, fillStep1, fillStep2, headings, heading, person, test,
  toConfirm, toStep2
} from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("happy path reaches the success screen", async ({ page }) => {
  await expect(heading(page, headings.step1)).toBeVisible();
  await fillStep1(page);
  await button(page, "Continue").click();
  await expect(heading(page, headings.step2)).toBeVisible();
  await fillStep2(page);
  await button(page, "Continue").click();
  await expect(heading(page, headings.confirm)).toBeVisible();
  await button(page, "Confirm & Continue").click();
  await expect(heading(page, headings.success)).toBeVisible();
  await expect(page.getByText("Submit successful")).toBeVisible();
});

test("Confirm shows every entered value", async ({ page }) => {
  await toConfirm(page);
  for (const value of Object.values(person)) {
    await expect(page.getByRole("definition").getByText(value, { exact: true })).toBeVisible();
  }
});

test("Confirm shows the placeholder for empty optionals", async ({ page }) => {
  await toStep2(page);
  await page.getByLabel("City").fill(person.city);
  await button(page, "Continue").click();
  await expect(heading(page, headings.confirm)).toBeVisible();
  for (const label of ["Occupation", "Bio"]) {
    const row = page.getByRole("term").filter({ hasText: label }).locator("xpath=..");
    await expect(row.getByRole("definition")).toContainText("—");
    await expect(row.getByRole("definition")).toContainText("Not provided");
  }
});

test("stepper marks every step completed on success", async ({ page }) => {
  await toConfirm(page);
  const steps = page.getByRole("listitem").filter({ hasText: /Details|Personal|Confirm/ });
  await expect(steps).toHaveCount(3);
  await expect(steps.nth(2)).toHaveAttribute("aria-current", "step");
  await button(page, "Confirm & Continue").click();
  await expect(heading(page, headings.success)).toBeVisible();
  for (let i = 0; i < 3; i++) {
    await expect(steps.nth(i)).toContainText("(completed)");
  }
});
