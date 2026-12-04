import { expect, test as base } from "@playwright/test";
import type { Page } from "@playwright/test";

// Do not import from src/theme here: it pulls in @fontsource CSS, which Node
// cannot load. The expected colours are hard-coded instead.
export type ThemeName = "viceCity" | "muiLight" | "muiDark";

export const themeColors: Record<ThemeName, string> = {
  viceCity: "#3b146b",
  muiLight: "#fff",
  muiDark: "#121212"
};

export const person = {
  firstName: "Jane",
  lastName: "Doe",
  email: "jane@example.com",
  occupation: "Engineer",
  city: "Helsinki",
  bio: "Loves tests."
};

export const headings = {
  step1: "Enter User Details",
  step2: "Enter Personal Details",
  confirm: "Confirm User Data",
  success: "Success"
};

export const test = base.extend<{ themeName: ThemeName }>({
  themeName: ["viceCity", { option: true }]
});

export { expect };

export const heading = (page: Page, name: string) =>
  page.getByRole("heading", { name, level: 2 });

export const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

export async function waitForFonts(page: Page) {
  await page.evaluate(() => document.fonts.ready);
}

export async function fillStep1(
  page: Page,
  values: Partial<Pick<typeof person, "firstName" | "lastName" | "email">> = {}
) {
  const v = { ...person, ...values };
  await page.getByLabel("First Name").fill(v.firstName);
  await page.getByLabel("Last Name").fill(v.lastName);
  await page.getByLabel("Email").fill(v.email);
}

export async function fillStep2(
  page: Page,
  values: Partial<Pick<typeof person, "occupation" | "city" | "bio">> = {}
) {
  const v = { ...person, ...values };
  await page.getByLabel("Occupation").fill(v.occupation);
  await page.getByLabel("City").fill(v.city);
  await page.getByLabel("Bio").fill(v.bio);
}

export async function toStep2(page: Page) {
  await fillStep1(page);
  await button(page, "Continue").click();
  await expect(heading(page, headings.step2)).toBeVisible();
}

export async function toConfirm(page: Page) {
  await toStep2(page);
  await fillStep2(page);
  await button(page, "Continue").click();
  await expect(heading(page, headings.confirm)).toBeVisible();
}

export async function toSuccess(page: Page) {
  await toConfirm(page);
  await button(page, "Confirm & Continue").click();
  await expect(heading(page, headings.success)).toBeVisible();
}
