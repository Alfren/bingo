import "fake-indexeddb/auto";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Root from "./Root";
import { deleteDatabase } from "./db";

beforeEach(async () => {
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
  await deleteDatabase();
});

afterEach(() => {
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe("Root", () => {
  it("toggles dark mode from the drawer and persists it", async () => {
    render(<Root />);

    fireEvent.click(
      await screen.findByRole("button", { name: "Open games list" })
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark mode" })
    );

    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe("dark");
    });
    expect(window.localStorage.getItem("bingo-color-mode")).toBe("dark");
  });
});
