import type { SxProps, Theme } from "@mui/material/styles";

// Screen-reader-only text (same technique as MUI's own visuallyHidden helper).
export const visuallyHidden: SxProps<Theme> = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px"
};
