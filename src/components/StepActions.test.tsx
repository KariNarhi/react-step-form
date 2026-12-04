import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StepActions from "./StepActions";

function setup(props: React.ComponentProps<typeof StepActions>) {
  const onSubmit = vi.fn((e: React.SyntheticEvent) => e.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <StepActions {...props} />
    </form>
  );
  return { onSubmit, user: userEvent.setup() };
}

test("without onBack only a submit Continue renders", () => {
  setup({});
  const buttons = screen.getAllByRole("button");
  expect(buttons).toHaveLength(1);
  expect(buttons[0]).toHaveTextContent("Continue");
  expect(buttons[0]).toHaveAttribute("type", "submit");
});

test("with onBack, Back is first, type button, and does not submit", async () => {
  const onBack = vi.fn();
  const { onSubmit, user } = setup({ onBack });
  const buttons = screen.getAllByRole("button");
  expect(buttons.map(b => b.textContent)).toEqual(["Back", "Continue"]);
  expect(buttons[0]).toHaveAttribute("type", "button");
  await user.click(buttons[0]);
  expect(onBack).toHaveBeenCalledTimes(1);
  expect(onSubmit).not.toHaveBeenCalled();
});

test("continueLabel changes the label", () => {
  setup({ continueLabel: "Confirm & Continue" });
  expect(screen.getByRole("button", { name: "Confirm & Continue" })).toBeInTheDocument();
});
