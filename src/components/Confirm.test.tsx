import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormProvider, useForm } from "react-hook-form";
import Confirm from "./Confirm";
import { initialValues } from "../schema";
import type { FormValues } from "../schema";

function Harness({ values, children }: { values: Partial<FormValues>; children: ReactNode }) {
  const methods = useForm<FormValues>({ defaultValues: { ...initialValues, ...values } });
  return <FormProvider {...methods}>{children}</FormProvider>;
}

const setup = (values: Partial<FormValues>) => {
  const onSubmit = vi.fn();
  const prevStep = vi.fn();
  render(
    <Harness values={values}>
      <Confirm onSubmit={onSubmit} prevStep={prevStep} />
    </Harness>
  );
  return { onSubmit, prevStep, user: userEvent.setup() };
};

const valueOf = (label: string) =>
  screen.getByText(label).nextElementSibling as HTMLElement;

test("empty optionals show a placeholder with Not provided (A7)", () => {
  setup({ firstName: "Jane" });
  const dd = valueOf("Occupation");
  expect(dd).toHaveTextContent("—");
  expect(dd).toHaveTextContent("Not provided");
  expect(dd.querySelector('[aria-hidden="true"]')).toHaveTextContent("—");
});

test("whitespace-only values show the placeholder and names are trimmed (B3)", () => {
  setup({ firstName: "  Jane  ", bio: "   ", occupation: "\t" });
  expect(valueOf("First Name").textContent).toBe("Jane");
  expect(valueOf("Bio")).toHaveTextContent("Not provided");
  expect(valueOf("Occupation")).toHaveTextContent("Not provided");
});

test("Back calls prevStep and submit calls onSubmit", async () => {
  const { onSubmit, prevStep, user } = setup({ firstName: "Jane" });
  await user.click(screen.getByRole("button", { name: "Back" }));
  expect(prevStep).toHaveBeenCalledTimes(1);
  expect(onSubmit).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Confirm & Continue" }));
  expect(onSubmit).toHaveBeenCalledTimes(1);
});
