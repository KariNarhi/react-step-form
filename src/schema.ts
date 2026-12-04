import { z } from "zod";

// Single source of truth for the form: fields, types and which are optional.
// A field is optional exactly when the empty string passes its schema.
export const userSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email address")),
  occupation: z.string().trim(), // optional
  city: z.string().trim().min(1, "City is required"),
  bio: z.string().trim() // optional
});

export type FormValues = z.infer<typeof userSchema>;
export type FormField = keyof FormValues;

// Which fields belong to which step; UserForm validates and maps errors by this.
export const steps: Record<1 | 2, FormField[]> = {
  1: ["firstName", "lastName", "email"],
  2: ["occupation", "city", "bio"]
};

export const initialValues: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  occupation: "",
  city: "",
  bio: ""
};

// A field is required if its schema rejects an empty string. This lets the UI
// derive the "required" marker from the schema instead of duplicating it.
export const isRequired = (field: FormField) =>
  !userSchema.shape[field].safeParse("").success;
