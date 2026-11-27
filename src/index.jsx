import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "./index.css";
import App from "./App";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { SnackbarProvider } from "notistack";
import ArcadeSnackbar from "./components/ArcadeSnackbar";
import { theme } from "./theme";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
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
    </ThemeProvider>
  </StrictMode>
);
