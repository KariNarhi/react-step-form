import type { ReactNode } from "react";
import Paper from "@mui/material/Paper";

// Card that wraps the form. Base styling uses theme tokens only; a theme can
// decorate it further through the `.app-panel` class (see theme/viceCity.ts).
export function Panel({ children }: { children: ReactNode }) {
  return (
    <Paper
      className="app-panel"
      elevation={3}
      sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 2 }}
    >
      {children}
    </Paper>
  );
}

export default Panel;
