import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ArcadeSnackbar from "./ArcadeSnackbar";

describe("ArcadeSnackbar", () => {
  it("renders a success message", () => {
    render(<ArcadeSnackbar id={1} message="Saved!" variant="success" />);

    expect(screen.getByRole("alert")).toHaveTextContent("Saved!");
  });

  it("renders an error message", () => {
    render(<ArcadeSnackbar id={2} message="Something broke" variant="error" />);

    expect(screen.getByRole("alert")).toHaveTextContent("Something broke");
  });
});
