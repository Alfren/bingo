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

export const createAppTheme = (mode = "light") => {
  const dark = mode === "dark";
  const stroke = dark ? colors.cream : colors.ink;
  const background = dark ? "#141223" : colors.cream;
  const paper = dark ? "#211E33" : colors.paper;
  const surface = dark ? "#2A2640" : colors.white;
  const textPrimary = dark ? "#F7F1E3" : colors.ink;
  const textSecondary = dark ? "#B8B2C8" : "#5B5B70";
  const divider = dark ? "rgba(247, 241, 227, 0.16)" : "rgba(27, 27, 47, 0.14)";
  const disabledBackground = dark ? "#3A3550" : "#E8E1D5";
  const softBackground = dark
    ? "rgba(255, 255, 255, 0.06)"
    : "rgba(255, 255, 255, 0.72)";
  const softHover = dark ? "rgba(255, 255, 255, 0.12)" : colors.white;
  const subtleHover = dark
    ? "rgba(255, 255, 255, 0.1)"
    : "rgba(27, 27, 47, 0.08)";
  const disabledText = dark
    ? "rgba(247, 241, 227, 0.45)"
    : "rgba(27, 27, 47, 0.45)";
  const disabledShadow = dark
    ? "rgba(247, 241, 227, 0.25)"
    : "rgba(27, 27, 47, 0.2)";

  return createTheme({
    palette: {
      mode,
      background: { default: background, paper },
      text: { primary: textPrimary, secondary: textSecondary },
      primary: { main: colors.coral, contrastText: colors.ink },
      secondary: { main: colors.teal, contrastText: colors.ink },
      warning: { main: colors.yellow, contrastText: colors.ink },
      error: { main: "#E23D3D", contrastText: colors.white },
      success: { main: "#1F9D6B", contrastText: colors.white },
      info: { main: colors.blue, contrastText: colors.ink },
      divider,
      stroke,
    },
    shape: { borderRadius: 18 },
    typography: {
      fontFamily: bodyFont,
      fontWeightRegular: 600,
      h1: {
        fontFamily: displayFont,
        fontWeight: 700,
        letterSpacing: "-0.03em",
      },
      h2: {
        fontFamily: displayFont,
        fontWeight: 700,
        letterSpacing: "-0.03em",
      },
      h3: {
        fontFamily: displayFont,
        fontWeight: 700,
        letterSpacing: "-0.02em",
      },
      h4: {
        fontFamily: displayFont,
        fontWeight: 700,
        letterSpacing: "-0.02em",
      },
      h5: {
        fontFamily: displayFont,
        fontWeight: 600,
        letterSpacing: "-0.01em",
      },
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
          "::selection": {
            backgroundColor: colors.yellow,
            color: colors.ink,
          },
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
            border: `2px solid ${stroke}`,
            minHeight: 44,
            paddingInline: 20,
            "&.Mui-disabled": {
              borderColor: dark
                ? "rgba(247, 241, 227, 0.25)"
                : "rgba(27, 27, 47, 0.25)",
              color: disabledText,
            },
          },
          contained: {
            boxShadow: `4px 4px 0 ${stroke}`,
            transition:
              "transform 120ms ease, box-shadow 120ms ease, background-color 120ms ease",
            "&:hover": {
              boxShadow: `2px 2px 0 ${stroke}`,
              transform: "translate(2px, 2px)",
            },
            "&:active": {
              boxShadow: "0 0 0 0",
              transform: "translate(4px, 4px)",
            },
            "&.Mui-disabled": {
              backgroundColor: disabledBackground,
              boxShadow: `3px 3px 0 ${disabledShadow}`,
            },
          },
          outlined: {
            backgroundColor: softBackground,
            "&:hover": { backgroundColor: softHover },
          },
          text: {
            borderColor: "transparent",
            "&:hover": {
              borderColor: "transparent",
              backgroundColor: subtleHover,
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
              backgroundColor: subtleHover,
              borderColor: stroke,
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `3px solid ${stroke}`,
            borderRadius: 26,
            boxShadow: `8px 8px 0 ${stroke}`,
            backgroundImage: "none",
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            border: `3px solid ${stroke}`,
            borderRadius: 26,
            boxShadow: `10px 10px 0 ${stroke}`,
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
              backgroundColor: surface,
              borderRadius: 16,
              fontWeight: 700,
              "& fieldset": { borderWidth: 2, borderColor: stroke },
              "&:hover fieldset": { borderColor: stroke },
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
            "&.Mui-focused": { color: textPrimary },
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: { root: { fontWeight: 700 } },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            border: `2px solid ${stroke}`,
            borderRadius: 16,
            boxShadow: `6px 6px 0 ${stroke}`,
            marginTop: 6,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontWeight: 700,
            gap: 8,
            "&:hover": {
              backgroundColor: dark
                ? "rgba(255, 201, 60, 0.18)"
                : "rgba(255, 201, 60, 0.35)",
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            border: `2px solid ${stroke}`,
            fontWeight: 800,
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            height: 14,
            borderRadius: 999,
            border: `2px solid ${stroke}`,
            backgroundColor: surface,
          },
          bar: { borderRadius: 999 },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: dark ? colors.cream : colors.ink,
            color: dark ? colors.ink : colors.white,
            fontWeight: 700,
            fontSize: "0.8rem",
            borderRadius: 10,
            padding: "6px 10px",
          },
        },
      },
      MuiBackdrop: {
        styleOverrides: { root: { backgroundColor: "rgba(0, 0, 0, 0.6)" } },
      },
    },
  });
};
