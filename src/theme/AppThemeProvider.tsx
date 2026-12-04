import { useEffect } from "react";
import type { ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { resolveThemeName, themes } from "./index";
import type { ThemeName } from "./index";

interface Props {
  name?: ThemeName;
  children: ReactNode;
}

export function AppThemeProvider({
  name = resolveThemeName(import.meta.env.VITE_THEME),
  children
}: Props) {
  const theme = themes[name];

  // Keep the browser chrome colour in step with the active theme
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme.palette.background.default);
  }, [theme]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default AppThemeProvider;
