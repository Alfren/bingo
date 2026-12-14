import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SnackbarProvider } from "notistack";
import App from "./App";
import { deleteDatabase } from "./db";

beforeEach(async () => {
  await deleteDatabase();
});

const renderApp = () =>
  render(
    <SnackbarProvider>
      <App />
    </SnackbarProvider>
  );

describe("App", () => {
  it("onboards with the empty state and creates a game", async () => {
    renderApp();

    expect(
      await screen.findByText("Your first game starts here")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Create your first game" })
    );

    fireEvent.change(await screen.findByLabelText(/Game name/), {
      target: { value: "Friday night" },
    });
    fireEvent.click(screen.getByRole("button", { name: "75-ball" }));
    fireEvent.click(screen.getByRole("button", { name: "Create game" }));

    expect(await screen.findByText("Friday night")).toBeInTheDocument();
    const drawButton = await screen.findByRole("button", {
      name: "Draw number",
    });
    expect(drawButton).toBeInTheDocument();

    fireEvent.click(drawButton);
    expect(await screen.findByText("1 / 75")).toBeInTheDocument();
  });

  it("shows an inline error for an existing game name", async () => {
    renderApp();

    fireEvent.click(
      await screen.findByRole("button", { name: "Create your first game" })
    );
    fireEvent.change(await screen.findByLabelText(/Game name/), {
      target: { value: "Friday night" },
    });
    fireEvent.click(screen.getByRole("button", { name: "75-ball" }));
    fireEvent.click(screen.getByRole("button", { name: "Create game" }));
    expect(await screen.findByText("Friday night")).toBeInTheDocument();

    fireEvent.click(await screen.findByRole("button", { name: "New game" }));
    fireEvent.change(await screen.findByLabelText(/Game name/), {
      target: { value: "friday night" },
    });
    fireEvent.click(screen.getByRole("button", { name: "75-ball" }));
    fireEvent.click(screen.getByRole("button", { name: "Create game" }));

    expect(await screen.findByText(/already in use/i)).toBeInTheDocument();
  });
});
