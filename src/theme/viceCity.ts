import "@fontsource/bebas-neue/latin.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import { createTheme } from "@mui/material/styles";

// GTA VI-inspired "Vice City" theme. The palette and fonts mirror the
// gta-vice-city-theme skill's gta-vi-theme.css; they are hex values here
// because MUI's colour helpers cannot read CSS variables.
const deepViolet = "#3b146b";
const purple = "#7b208f";
const magenta = "#c9349b";
const coralPink = "#f36a78";
const orange = "#ff9b55";
const warmYellow = "#ffb458";
const errorPink = "#ffb3bf";

const fontDisplay = '"Bebas Neue", Impact, "Arial Narrow", sans-serif';
const fontBody =
  '"Poppins", -apple-system, "Segoe UI", Roboto, sans-serif';

const sunset = `linear-gradient(90deg, ${coralPink}, ${orange}, ${warmYellow})`;
const rainbow = `linear-gradient(90deg, ${magenta}, ${coralPink}, ${orange}, ${warmYellow})`;
const glass = "rgba(59, 20, 107, 0.75)";
const glow = "0 0 0 0.2rem rgba(255, 180, 88, 0.4)";

const display = {
  fontFamily: fontDisplay,
  fontWeight: 400,
  letterSpacing: "0.06em",
  textTransform: "uppercase" as const
};

export const viceCity = createTheme({
  palette: {
    mode: "dark",
    primary: { main: coralPink, contrastText: deepViolet },
    secondary: { main: warmYellow, contrastText: deepViolet },
    error: { main: errorPink },
    background: { default: deepViolet, paper: "rgba(59, 20, 107, 0.55)" },
    text: { primary: "#ffffff", secondary: "rgba(255, 255, 255, 0.75)" }
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: fontBody,
    h1: display,
    h2: display,
    h3: display,
    h4: { ...display, fontSize: "2.5rem" },
    h5: display,
    h6: display,
    button: {
      fontFamily: fontDisplay,
      fontSize: "1.35rem",
      fontWeight: 400,
      letterSpacing: "0.1em",
      textTransform: "uppercase"
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: "100vh",
          backgroundAttachment: "fixed",
          background: `linear-gradient(180deg, ${deepViolet} 0%, ${purple} 40%, ${magenta} 75%, ${coralPink} 100%)`
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: deepViolet,
          backgroundImage: `${rainbow}`,
          backgroundSize: "100% 4px",
          backgroundPosition: "bottom",
          backgroundRepeat: "no-repeat",
          boxShadow: "0 10px 30px rgba(30, 5, 60, 0.45)"
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          "&.app-panel": {
            background: `${rainbow} top / 100% 4px no-repeat, rgba(59, 20, 107, 0.55)`,
            border: "1px solid rgba(255, 255, 255, 0.14)",
            borderRadius: 16,
            boxShadow: "0 20px 50px rgba(30, 5, 60, 0.45)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)"
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: { root: { borderRadius: 8, paddingInline: "1.5rem" } },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            color: deepViolet,
            background: sunset,
            boxShadow: "none",
            "&:hover, &.Mui-focusVisible": {
              filter: "brightness(1.08)",
              boxShadow: glow
            }
          }
        },
        {
          props: { variant: "outlined", color: "secondary" },
          style: {
            color: warmYellow,
            background: glass,
            border: `2px solid ${warmYellow}`,
            "&:hover, &.Mui-focusVisible": {
              color: deepViolet,
              background: warmYellow,
              border: `2px solid ${warmYellow}`,
              boxShadow: glow
            }
          }
        }
      ]
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background: glass,
          "& .MuiOutlinedInput-notchedOutline": {
            borderWidth: 2,
            borderColor: magenta
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: coralPink
          },
          "&.Mui-focused": { boxShadow: glow },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: warmYellow
          },
          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: errorPink
          }
        },
        input: { "&::placeholder": { color: "rgba(255, 255, 255, 0.65)", opacity: 1 } }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { "&.Mui-focused": { color: warmYellow } }
      }
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: "rgba(255, 255, 255, 0.45)",
          "& .MuiStepIcon-text": { fill: "#ffffff" },
          "&.Mui-active": { color: warmYellow },
          "&.Mui-active .MuiStepIcon-text": { fill: deepViolet },
          "&.Mui-completed": { color: coralPink }
        }
      }
    },
    MuiStepLabel: {
      styleOverrides: {
        label: {
          fontFamily: fontDisplay,
          fontSize: "1.1rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          "&.Mui-active": { color: warmYellow }
        }
      }
    }
  }
});
