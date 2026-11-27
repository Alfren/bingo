import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach } from "vitest";

if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

const originalError = console.error;

beforeEach(() => {
  console.error = (...args) => {
    if (String(args[0]).includes("React does not recognize")) {
      throw new Error(String(args[0]));
    }
    originalError(...args);
  };
});

afterEach(() => {
  console.error = originalError;
  cleanup();
});
