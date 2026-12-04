import { ACTIVE_THEME, resolveThemeName } from "./index";

describe("resolveThemeName", () => {
  test.each([undefined, "", "nope", "toString", "__proto__", "constructor"])(
    "falls back to the active theme for %j (B1)",
    value => {
      expect(resolveThemeName(value)).toBe(ACTIVE_THEME);
    }
  );

  test("returns a registered theme name", () => {
    expect(resolveThemeName("muiDark")).toBe("muiDark");
  });
});
