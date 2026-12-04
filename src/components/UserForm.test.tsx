import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { UseFormReturn } from "react-hook-form";
import UserForm from "./UserForm";
import AppThemeProvider from "../theme/AppThemeProvider";
import type { FormValues } from "../schema";

// Capture the form instance so a test can put invalid data in place of a
// user who somehow bypassed step validation.
const captured = vi.hoisted(() => ({ methods: undefined as unknown }));
vi.mock("react-hook-form", async importOriginal => {
  const actual = await importOriginal<typeof import("react-hook-form")>();
  return {
    ...actual,
    useForm: (...args: Parameters<typeof actual.useForm>) => {
      const methods = actual.useForm(...args);
      captured.methods = methods;
      return methods;
    }
  };
});

async function reachConfirm() {
  const user = userEvent.setup();
  render(
    <AppThemeProvider>
      <UserForm />
    </AppThemeProvider>
  );
  await user.type(screen.getByLabelText(/First Name/), "Jane");
  await user.type(screen.getByLabelText(/Last Name/), "Doe");
  await user.type(screen.getByLabelText(/Email/), "jane@example.com");
  await user.click(screen.getByRole("button", { name: "Continue" }));
  await user.type(await screen.findByLabelText(/City/), "Helsinki");
  await user.click(screen.getByRole("button", { name: "Continue" }));
  await screen.findByRole("heading", { name: "Confirm User Data" });
  return user;
}

const form = () => captured.methods as UseFormReturn<FormValues>;

test("failed final validation returns to the step 1 error (B4)", async () => {
  const user = await reachConfirm();
  act(() => form().setValue("lastName", ""));
  await user.click(screen.getByRole("button", { name: "Confirm & Continue" }));
  expect(await screen.findByRole("heading", { name: "Enter User Details" })).toBeInTheDocument();
  expect(await screen.findByText("Last name is required")).toBeInTheDocument();
});

test("failed final validation returns to the step 2 error (B4)", async () => {
  const user = await reachConfirm();
  act(() => form().setValue("city", ""));
  await user.click(screen.getByRole("button", { name: "Confirm & Continue" }));
  expect(await screen.findByRole("heading", { name: "Enter Personal Details" })).toBeInTheDocument();
  expect(await screen.findByText("City is required")).toBeInTheDocument();
});

test("with errors in both steps it returns to the first one (B4)", async () => {
  const user = await reachConfirm();
  act(() => {
    form().setValue("email", "");
    form().setValue("city", "");
  });
  await user.click(screen.getByRole("button", { name: "Confirm & Continue" }));
  expect(await screen.findByRole("heading", { name: "Enter User Details" })).toBeInTheDocument();
});
