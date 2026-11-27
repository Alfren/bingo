import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/bingo/",
  resolve: {
    // Keep a single React/Emotion instance while Vite re-optimizes deps.
    dedupe: [
      "react",
      "react-dom",
      "@emotion/react",
      "@emotion/styled",
      "@mui/material",
      "@mui/system",
    ],
  },
  server: {
    host: true,
    port: 3001,
    strictPort: true,
    // Allow access through non-localhost hostnames (e.g. a LAN IP).
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 3001,
  },
  build: {
    // MUI + React land just above the default 500 kB warning threshold.
    chunkSizeWarningLimit: 650,
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    css: true,
  },
});
