import "vitest";
import type { AxeMatchers } from "vitest-axe/matchers";

// vitest-axe 0.1.0 augments the old `Vi.Assertion` namespace, so declare the
// matcher types for Vitest 5 by hand.
declare module "vitest" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Matchers<R extends void | Promise<void> = void | Promise<void>, T = unknown>
    extends AxeMatchers {}
}
