import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import GameCard from "./GameCard";

const makeGroup = (overrides = {}) => ({
  id: 1,
  name: "Team A",
  count: [4, 9, 12],
  min: 1,
  total: 3,
  next: 0,
  expanded: true,
  ...overrides,
});

const renderCard = (group = makeGroup()) => {
  const handlers = {
    onDraw: vi.fn(),
    onReset: vi.fn(),
    onDelete: vi.fn(),
  };
  render(<GameCard group={group} {...handlers} />);
  return handlers;
};

describe("GameCard", () => {
  it("starts ready and triggers a draw", () => {
    const { onDraw } = renderCard();

    expect(screen.getByText("Tap draw to start")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Draw number" }));

    expect(onDraw).toHaveBeenCalledTimes(1);
  });

  it("shows the current number and remaining count", () => {
    renderCard(makeGroup({ next: 2 }));

    expect(screen.getAllByText("9").length).toBeGreaterThan(0);
    expect(screen.getByText("1 number to go")).toBeInTheDocument();
    expect(screen.getByText("2 drawn")).toBeInTheDocument();
  });

  it("celebrates completion and offers a replay", () => {
    const { onReset } = renderCard(makeGroup({ next: 3 }));

    expect(screen.getByText("BINGO!")).toBeInTheDocument();
    expect(screen.getByText("Card full — nice work!")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("exposes reset and delete from the options menu", () => {
    const { onReset, onDelete } = renderCard(makeGroup({ next: 1 }));

    fireEvent.click(screen.getByRole("button", { name: "Options for Team A" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Reset game" }));
    expect(onReset).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Options for Team A" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete game" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
