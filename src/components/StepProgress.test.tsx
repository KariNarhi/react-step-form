import { render, screen, within } from "@testing-library/react";
import StepProgress from "./StepProgress";

const items = () => screen.getAllByRole("listitem");

test("renders the three steps", () => {
  render(<StepProgress activeStep={0} />);
  expect(items().map(i => i.textContent)).toEqual([
    expect.stringContaining("Details"),
    expect.stringContaining("Personal"),
    expect.stringContaining("Confirm")
  ]);
});

test("activeStep 1 completes step 1 and marks Personal current (A3)", () => {
  render(<StepProgress activeStep={1} />);
  const [details, personal, confirm] = items();
  expect(within(details).getByText(/completed/)).toBeInTheDocument();
  expect(details).not.toHaveAttribute("aria-current");
  expect(personal).toHaveAttribute("aria-current", "step");
  expect(within(personal).getByText(/current/)).toBeInTheDocument();
  expect(confirm).not.toHaveAttribute("aria-current");
  expect(within(confirm).queryByText(/completed|current/)).toBeNull();
});

test("activeStep 3 completes all steps", () => {
  render(<StepProgress activeStep={3} />);
  for (const item of items()) {
    expect(within(item).getByText(/completed/)).toBeInTheDocument();
    expect(item).not.toHaveAttribute("aria-current");
  }
});
