import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { themes } from "./theme";
import type { ThemeName } from "./theme";

type User = ReturnType<typeof userEvent.setup>;

const heading = (name: string) => screen.getByRole("heading", { name });
const click = (user: User, name: string) =>
  user.click(screen.getByRole("button", { name }));

async function fillStep1(user: User) {
  await user.type(screen.getByLabelText(/First Name/), "Jane");
  await user.type(screen.getByLabelText(/Last Name/), "Doe");
  await user.type(screen.getByLabelText(/Email/), "jane@example.com");
}

test("renders step 1", () => {
  render(<App />);
  expect(heading("Enter User Details")).toBeInTheDocument();
});

test("empty step 1 shows required errors and stays on the step", async () => {
  const user = userEvent.setup();
  render(<App />);
  await click(user, "Continue");
  expect(await screen.findByText("First name is required")).toBeInTheDocument();
  expect(screen.getByText("Last name is required")).toBeInTheDocument();
  expect(screen.getByText("Email is required")).toBeInTheDocument();
  expect(heading("Enter User Details")).toBeInTheDocument();
});

test("invalid email is rejected", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText(/First Name/), "Jane");
  await user.type(screen.getByLabelText(/Last Name/), "Doe");
  await user.type(screen.getByLabelText(/Email/), "not-an-email");
  await click(user, "Continue");
  expect(
    await screen.findByText("Enter a valid email address")
  ).toBeInTheDocument();
  expect(heading("Enter User Details")).toBeInTheDocument();
});

test("valid step 1 continues to step 2", async () => {
  const user = userEvent.setup();
  render(<App />);
  await fillStep1(user);
  await click(user, "Continue");
  expect(await screen.findByRole("heading", { name: "Enter Personal Details" })).toBeInTheDocument();
});

test("step 2: city is required, occupation and bio are optional", async () => {
  const user = userEvent.setup();
  render(<App />);
  await fillStep1(user);
  await click(user, "Continue");
  await screen.findByRole("heading", { name: "Enter Personal Details" });

  await click(user, "Continue");
  expect(await screen.findByText("City is required")).toBeInTheDocument();
  expect(heading("Enter Personal Details")).toBeInTheDocument();

  await user.type(screen.getByLabelText(/City/), "Helsinki");
  await click(user, "Continue");
  expect(await screen.findByRole("heading", { name: "Confirm User Data" })).toBeInTheDocument();
});

test("Back keeps entered values and Confirm shows them", async () => {
  const user = userEvent.setup();
  render(<App />);
  await fillStep1(user);
  await click(user, "Continue");
  await user.type(await screen.findByLabelText(/City/), "Helsinki");
  await click(user, "Continue");
  await screen.findByRole("heading", { name: "Confirm User Data" });
  expect(screen.getByText("Jane")).toBeInTheDocument();
  expect(screen.getByText("Helsinki")).toBeInTheDocument();

  await click(user, "Back");
  expect(await screen.findByLabelText(/City/)).toHaveValue("Helsinki");
  await click(user, "Back");
  expect(await screen.findByLabelText(/First Name/)).toHaveValue("Jane");
});

test("confirming reaches the success screen", async () => {
  const user = userEvent.setup();
  render(<App />);
  await fillStep1(user);
  await click(user, "Continue");
  await user.type(await screen.findByLabelText(/City/), "Helsinki");
  await click(user, "Continue");
  await click(user, "Confirm & Continue");
  expect(await screen.findByRole("heading", { name: "Success" })).toBeInTheDocument();
});

test("Back button comes before Continue", async () => {
  const user = userEvent.setup();
  render(<App />);
  await fillStep1(user);
  await click(user, "Continue");
  await screen.findByRole("heading", { name: "Enter Personal Details" });
  const labels = screen.getAllByRole("button").map(b => b.textContent);
  expect(labels).toEqual(["Back", "Continue"]);
});

test.each(Object.keys(themes) as ThemeName[])(
  "renders and validates under the %s theme",
  async name => {
    const user = userEvent.setup();
    render(<App themeName={name} />);
    expect(heading("Enter User Details")).toBeInTheDocument();
    await click(user, "Continue");
    expect(await screen.findByText("First name is required")).toBeInTheDocument();
  }
);

async function toStep2(user: User) {
  await fillStep1(user);
  await click(user, "Continue");
  await screen.findByRole("heading", { name: "Enter Personal Details" });
}

describe("keyboard and focus", () => {
  test("Enter in Email advances, and Enter in Bio does not", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText(/First Name/), "Jane");
    await user.type(screen.getByLabelText(/Last Name/), "Doe");
    await user.type(screen.getByLabelText(/Email/), "jane@example.com{Enter}");
    await screen.findByRole("heading", { name: "Enter Personal Details" });

    await user.type(screen.getByLabelText(/City/), "Helsinki");
    await user.type(screen.getByLabelText(/Bio/), "line one{Enter}line two");
    expect(screen.getByLabelText(/Bio/)).toHaveValue("line one\nline two");
    expect(heading("Enter Personal Details")).toBeInTheDocument();
  });

  test("Continue focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText(/First Name/), "Jane");
    await click(user, "Continue");
    await screen.findByText("Last name is required");
    await waitFor(() => expect(screen.getByLabelText(/Last Name/)).toHaveFocus());

    await user.type(screen.getByLabelText(/Last Name/), "Doe");
    await user.type(screen.getByLabelText(/Email/), "jane@example.com");
    await click(user, "Continue");
    await screen.findByRole("heading", { name: "Enter Personal Details" });
    await click(user, "Continue");
    await screen.findByText("City is required");
    await waitFor(() => expect(screen.getByLabelText(/City/)).toHaveFocus());
  });

  test("nothing is focused on first render, and each new heading gets focus (A1)", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.body).toHaveFocus();

    await toStep2(user);
    expect(heading("Enter Personal Details")).toHaveFocus();

    await user.type(screen.getByLabelText(/City/), "Helsinki");
    await click(user, "Continue");
    await screen.findByRole("heading", { name: "Confirm User Data" });
    expect(heading("Confirm User Data")).toHaveFocus();

    await click(user, "Confirm & Continue");
    await screen.findByRole("heading", { name: "Success" });
    expect(heading("Success")).toHaveFocus();
  });
});

describe("validation edge cases", () => {
  test("whitespace-only first name is rejected", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText(/First Name/), "   ");
    await user.type(screen.getByLabelText(/Last Name/), "Doe");
    await user.type(screen.getByLabelText(/Email/), "jane@example.com");
    await click(user, "Continue");
    expect(await screen.findByText("First name is required")).toBeInTheDocument();
  });

  test("whitespace-only city is rejected", async () => {
    const user = userEvent.setup();
    render(<App />);
    await toStep2(user);
    await user.type(screen.getByLabelText(/City/), "   ");
    await click(user, "Continue");
    expect(await screen.findByText("City is required")).toBeInTheDocument();
    expect(heading("Enter Personal Details")).toBeInTheDocument();
  });

  test("a double submit cannot skip step 2's validation (B2)", async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillStep1(user);
    const form = screen.getByRole("heading", { name: "Enter User Details" }).closest("form")!;
    fireEvent.submit(form);
    fireEvent.submit(form);
    await screen.findByRole("heading", { name: "Enter Personal Details" });
    await new Promise(resolve => setTimeout(resolve, 50));
    expect(heading("Enter Personal Details")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Confirm User Data" })).toBeNull();
  });
});

describe("stepper and landmarks", () => {
  test("success shows all three steps completed", async () => {
    const user = userEvent.setup();
    render(<App />);
    await toStep2(user);
    await user.type(screen.getByLabelText(/City/), "Helsinki");
    await click(user, "Continue");
    await click(user, "Confirm & Continue");
    await screen.findByRole("heading", { name: "Success" });
    for (const item of screen.getAllByRole("listitem")) {
      expect(within(item).getByText(/completed/)).toBeInTheDocument();
    }
  });

  test("has exactly one h1 and one main landmark (A2)", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
  });
});
