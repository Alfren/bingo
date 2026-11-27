import { createTheme } from "@mui/material/styles";

export const colors = {
  ink: "#1B1B2F",
  cream: "#FFF7E8",
  paper: "#FFFDF7",
  white: "#FFFFFF",
  coral: "#FF5C5C",
  yellow: "#FFC93C",
  mint: "#8BE0D8",
  pink: "#FFAFCC",
  lavender: "#CDB4FF",
  sky: "#A7D8FF",
  peach: "#FFC09F",
  teal: "#00B8A9",
  blue: "#4D96FF",
  purple: "#8B5CF6",
};

export const displayFont =
  '"Fredoka Variable", "Fredoka", "Nunito Variable", system-ui, sans-serif';
export const bodyFont = '"Nunito Variable", "Nunito", system-ui, sans-serif';

const hardShadow = `4px 4px 0 ${colors.ink}`;

export const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: colors.cream, paper: colors.paper },
    text: { primary: colors.ink, secondary: "#5B5B70" },
    primary: { main: colors.coral, contrastText: colors.ink },
    secondary: { main: colors.teal, contrastText: colors.ink },
    warning: { main: colors.yellow, contrastText: colors.ink },
    error: { main: "#E23D3D", contrastText: colors.white },
    success: { main: "#1F9D6B", contrastText: colors.white },
    info: { main: colors.blue, contrastText: colors.ink },
    divider: "rgba(27, 27, 47, 0.14)",
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily: bodyFont,
    fontWeightRegular: 600,
    h1: { fontFamily: displayFont, fontWeight: 700, letterSpacing: "-0.03em" },
    h2: { fontFamily: displayFont, fontWeight: 700, letterSpacing: "-0.03em" },
    h3: { fontFamily: displayFont, fontWeight: 700, letterSpacing: "-0.02em" },
    h4: { fontFamily: displayFont, fontWeight: 700, letterSpacing: "-0.02em" },
    h5: { fontFamily: displayFont, fontWeight: 600, letterSpacing: "-0.01em" },
    h6: { fontFamily: displayFont, fontWeight: 600 },
    button: {
      fontFamily: displayFont,
      fontWeight: 600,
      letterSpacing: "0.01em",
      textTransform: "none",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "::selection": { backgroundColor: colors.yellow },
        ":focus-visible": {
          outline: `3px solid ${colors.blue}`,
          outlineOffset: 3,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          border: `2px solid ${colors.ink}`,
          minHeight: 44,
          paddingInline: 20,
          "&.Mui-disabled": {
            borderColor: "rgba(27, 27, 47, 0.25)",
            color: "rgba(27, 27, 47, 0.45)",
          },
        },
        contained: {
          boxShadow: hardShadow,
          transition:
            "transform 120ms ease, box-shadow 120ms ease, background-color 120ms ease",
          "&:hover": {
            boxShadow: `2px 2px 0 ${colors.ink}`,
            transform: "translate(2px, 2px)",
          },
          "&:active": {
            boxShadow: "0 0 0 0",
            transform: "translate(4px, 4px)",
          },
          "&.Mui-disabled": {
            backgroundColor: "#E8E1D5",
            boxShadow: `3px 3px 0 rgba(27, 27, 47, 0.2)`,
          },
        },
        outlined: {
          backgroundColor: "rgba(255, 255, 255, 0.72)",
          "&:hover": { backgroundColor: colors.white },
        },
        text: {
          borderColor: "transparent",
          "&:hover": {
            borderColor: "transparent",
            backgroundColor: "rgba(27, 27, 47, 0.06)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          border: "2px solid transparent",
          transition: "background-color 120ms ease, transform 120ms ease",
          "&:hover": {
            backgroundColor: "rgba(27, 27, 47, 0.08)",
            borderColor: colors.ink,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `3px solid ${colors.ink}`,
          borderRadius: 26,
          boxShadow: `8px 8px 0 ${colors.ink}`,
          backgroundImage: "none",
          backgroundColor: colors.paper,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          border: `3px solid ${colors.ink}`,
          borderRadius: 26,
          boxShadow: `10px 10px 0 ${colors.ink}`,
          backgroundImage: "none",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: displayFont,
          fontWeight: 700,
          fontSize: "1.75rem",
        },
      },
    },
    MuiDialogContentText: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: colors.white,
            borderRadius: 16,
            fontWeight: 700,
            "& fieldset": { borderWidth: 2, borderColor: colors.ink },
            "&:hover fieldset": { borderColor: colors.ink },
            "&.Mui-focused fieldset": {
              borderWidth: 3,
              borderColor: colors.coral,
            },
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          "&.Mui-focused": { color: colors.ink },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: { root: { fontWeight: 700 } },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: `2px solid ${colors.ink}`,
          borderRadius: 16,
          boxShadow: `6px 6px 0 ${colors.ink}`,
          marginTop: 6,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          gap: 8,
          "&:hover": { backgroundColor: "rgba(255, 201, 60, 0.35)" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          border: `2px solid ${colors.ink}`,
          fontWeight: 800,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 14,
          borderRadius: 999,
          border: `2px solid ${colors.ink}`,
          backgroundColor: colors.white,
        },
        bar: { borderRadius: 999 },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: colors.ink,
          fontWeight: 700,
          fontSize: "0.8rem",
          borderRadius: 10,
          padding: "6px 10px",
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: { root: { backgroundColor: "rgba(27, 27, 47, 0.55)" } },
    },
  },
});
