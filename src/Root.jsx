import { useEffect, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { SnackbarProvider } from "notistack";
import App from "./App";
import ArcadeSnackbar from "./components/ArcadeSnackbar";
import { ColorModeContext } from "./colorMode";
import { createAppTheme } from "./theme";

const STORAGE_KEY = "bingo-color-mode";

const getInitialMode = () => {
  if (typeof window === "undefined") return "light";

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const Root = () => {
  const [mode, setMode] = useState(getInitialMode);
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;

    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage failures (private mode, etc.).
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", mode === "dark" ? "#141223" : "#FFF7E8");
  }, [mode]);

  const colorMode = useMemo(
    () => ({
      mode,
      toggle: () => setMode((value) => (value === "dark" ? "light" : "dark")),
    }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ColorModeContext.Provider value={colorMode}>
        <SnackbarProvider
          maxSnack={3}
          preventDuplicate
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          autoHideDuration={2800}
          Components={{
            default: ArcadeSnackbar,
            success: ArcadeSnackbar,
            error: ArcadeSnackbar,
            warning: ArcadeSnackbar,
            info: ArcadeSnackbar,
          }}
        >
          <App />
        </SnackbarProvider>
      </ColorModeContext.Provider>
    </ThemeProvider>
  );
};

export default Root;
