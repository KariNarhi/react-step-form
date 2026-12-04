import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { configureAxe } from "vitest-axe";
import App from "./App";

// jsdom has no layout, so colour contrast is checked in Playwright instead.
const axe = configureAxe({ rules: { "color-contrast": { enabled: false } } });
const TIMEOUT = 15_000;

const user = () => userEvent.setup();
const click = (u: ReturnType<typeof user>, name: string) =>
  u.click(screen.getByRole("button", { name }));

async function toStep2(u: ReturnType<typeof user>) {
  await u.type(screen.getByLabelText(/First Name/), "Jane");
  await u.type(screen.getByLabelText(/Last Name/), "Doe");
  await u.type(screen.getByLabelText(/Email/), "jane@example.com");
  await click(u, "Continue");
  await screen.findByRole("heading", { name: "Enter Personal Details" });
}

test("step 1 has no violations", async () => {
  const { container } = render(<App />);
  expect(await axe(container)).toHaveNoViolations();
}, TIMEOUT);

test("step 1 with errors has no violations", async () => {
  const u = user();
  const { container } = render(<App />);
  await click(u, "Continue");
  await screen.findByText("First name is required");
  expect(await axe(container)).toHaveNoViolations();
}, TIMEOUT);

test("step 2 has no violations", async () => {
  const u = user();
  const { container } = render(<App />);
  await toStep2(u);
  expect(await axe(container)).toHaveNoViolations();
}, TIMEOUT);

test("confirm has no violations", async () => {
  const u = user();
  const { container } = render(<App />);
  await toStep2(u);
  await u.type(screen.getByLabelText(/City/), "Helsinki");
  await click(u, "Continue");
  await screen.findByRole("heading", { name: "Confirm User Data" });
  expect(await axe(container)).toHaveNoViolations();
}, TIMEOUT);

test("success has no violations", async () => {
  const u = user();
  const { container } = render(<App />);
  await toStep2(u);
  await u.type(screen.getByLabelText(/City/), "Helsinki");
  await click(u, "Continue");
  await click(u, "Confirm & Continue");
  await screen.findByRole("heading", { name: "Success" });
  expect(await axe(container)).toHaveNoViolations();
}, TIMEOUT);
