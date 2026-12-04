import { createTheme } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";
import { viceCity } from "./viceCity";

// MUI's built-in theme in its two modes. MUI has no named theme gallery beyond
// these, but any other Theme object can be added to `themes` as one more line.
const muiLight = createTheme();
const muiDark = createTheme({ palette: { mode: "dark" } });

export const themes = { viceCity, muiLight, muiDark } satisfies Record<
  string,
  Theme
>;

export type ThemeName = keyof typeof themes;

// Change this line to switch the app's theme
// (or set VITE_THEME=muiDark in .env.local).
export const ACTIVE_THEME: ThemeName = "viceCity";

export const resolveThemeName = (value?: string): ThemeName =>
  value && Object.hasOwn(themes, value) ? (value as ThemeName) : ACTIVE_THEME;
