import { initialValues, isRequired, steps, userSchema } from "./schema";
import type { FormField } from "./schema";

const valid = {
  firstName: "Jane",
  lastName: "Doe",
  email: "jane@example.com",
  occupation: "",
  city: "Helsinki",
  bio: ""
};

const messages = {
  firstName: "First name is required",
  lastName: "Last name is required",
  city: "City is required"
} as const;

const messageFor = (data: object, field: string) =>
  userSchema.safeParse(data).error?.issues.find(i => i.path[0] === field)?.message;

describe("userSchema", () => {
  test.each(Object.keys(messages) as (keyof typeof messages)[])(
    "%s rejects empty and whitespace-only values",
    field => {
      expect(messageFor({ ...valid, [field]: "" }, field)).toBe(messages[field]);
      expect(messageFor({ ...valid, [field]: "   " }, field)).toBe(messages[field]);
    }
  );

  test("trims values", () => {
    const result = userSchema.parse({ ...valid, firstName: "  Jane  " });
    expect(result.firstName).toBe("Jane");
  });

  test("email messages", () => {
    expect(messageFor({ ...valid, email: "" }, "email")).toBe("Email is required");
    expect(messageFor({ ...valid, email: "not-an-email" }, "email")).toBe(
      "Enter a valid email address"
    );
    expect(userSchema.safeParse({ ...valid, email: "  jane@example.com  " }).success).toBe(true);
  });

  test("occupation and bio accept empty and whitespace", () => {
    expect(userSchema.safeParse({ ...valid, occupation: "  ", bio: "   " }).success).toBe(true);
    expect(userSchema.safeParse({ ...valid, occupation: "", bio: "" }).success).toBe(true);
  });

  test("isRequired is true for four fields and false for two", () => {
    const fields = Object.keys(userSchema.shape) as FormField[];
    expect(fields.filter(isRequired).sort()).toEqual(["city", "email", "firstName", "lastName"]);
    expect(fields.filter(f => !isRequired(f)).sort()).toEqual(["bio", "occupation"]);
  });

  test("initial values fail on exactly the four required fields", () => {
    const result = userSchema.safeParse(initialValues);
    const failed = new Set(result.error?.issues.map(i => i.path[0]));
    expect([...failed].sort()).toEqual(["city", "email", "firstName", "lastName"]);
  });

  test("steps cover every schema field exactly once (B5)", () => {
    const all = [...steps[1], ...steps[2]].sort();
    expect(all).toEqual(Object.keys(userSchema.shape).sort());
  });
});
