import { useEffect } from "react";
import type { ReactNode } from "react";
import { act, render, screen } from "@testing-library/react";
import { FormProvider, useForm } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormTextField from "./FormTextField";
import { initialValues, userSchema } from "../schema";
import type { FormValues } from "../schema";

let methods: UseFormReturn<FormValues>;

function Harness({ children }: { children: ReactNode }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: initialValues
  });
  useEffect(() => {
    methods = form;
  });
  return <FormProvider {...form}>{children}</FormProvider>;
}

test("required fields are required and optional ones are not", () => {
  render(
    <Harness>
      <FormTextField name="city" label="City" placeholder="c" />
      <FormTextField name="occupation" label="Occupation" placeholder="o" />
    </Harness>
  );
  expect(screen.getByLabelText(/City/)).toBeRequired();
  expect(screen.getByLabelText(/Occupation/)).not.toBeRequired();
});

test("an error sets aria-invalid and describes the field", async () => {
  render(
    <Harness>
      <FormTextField name="city" label="City" placeholder="c" />
    </Harness>
  );
  await act(() => methods.trigger("city"));
  const input = screen.getByLabelText(/City/);
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription("City is required");
});

test("multiline renders a textarea", () => {
  render(
    <Harness>
      <FormTextField name="bio" label="Bio" placeholder="b" multiline />
    </Harness>
  );
  expect(screen.getByLabelText(/Bio/).tagName).toBe("TEXTAREA");
});

test("type and autoComplete pass through (A6)", () => {
  render(
    <Harness>
      <FormTextField
        name="email"
        label="Email"
        placeholder="e"
        type="email"
        autoComplete="email"
      />
    </Harness>
  );
  const input = screen.getByLabelText(/Email/);
  expect(input).toHaveAttribute("type", "email");
  expect(input).toHaveAttribute("autocomplete", "email");
});
