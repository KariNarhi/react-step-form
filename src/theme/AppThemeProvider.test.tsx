import { render } from "@testing-library/react";
import App from "../App";
import type { ThemeName } from "./index";

const meta = () =>
  document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null;

describe("theme-color meta tag", () => {
  beforeEach(() => {
    const tag = document.createElement("meta");
    tag.name = "theme-color";
    tag.content = "#000000";
    document.head.appendChild(tag);
  });

  afterEach(() => {
    meta()?.remove();
  });

  test.each([
    ["viceCity", "#3b146b"],
    ["muiLight", "#fff"],
    ["muiDark", "#121212"]
  ] as [ThemeName, string][])("%s sets %s", (name, color) => {
    render(<App themeName={name} />);
    expect(meta()?.content).toBe(color);
  });

  test("does not throw when the meta tag is missing", () => {
    meta()?.remove();
    expect(() => render(<App themeName="muiDark" />)).not.toThrow();
  });

  test("VITE_THEME selects the theme", () => {
    vi.stubEnv("VITE_THEME", "muiDark");
    render(<App />);
    expect(meta()?.content).toBe("#121212");
  });
});
