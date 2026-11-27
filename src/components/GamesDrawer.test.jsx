import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import GamesDrawer from "./GamesDrawer";
import { ColorModeContext } from "../colorMode";

const originalMatchMedia = window.matchMedia;

const mockTablet = () => {
  window.matchMedia = (query) => ({
    matches: true,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
};

const groups = [
  { id: 1, name: "Alpha", count: [], min: 1, total: 75, next: 3 },
  { id: 2, name: "Beta", count: [], min: 1, total: 90, next: 90 },
];

const setup = () => {
  const handlers = {
    onClose: vi.fn(),
    onSelect: vi.fn(),
    onNewGame: vi.fn(),
    onToggleDevMode: vi.fn(),
    onResetAll: vi.fn(),
  };

  render(
    <GamesDrawer
      mobileOpen
      groups={groups}
      activeId={1}
      devMode={false}
      {...handlers}
    />
  );

  return handlers;
};

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

describe("GamesDrawer", () => {
  it("marks the active game and switches games", () => {
    const { onSelect } = setup();

    expect(screen.getByRole("button", { name: "Show Alpha" })).toHaveAttribute(
      "aria-current",
      "true"
    );
    expect(screen.getByText("BINGO!")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show Beta" }));
    expect(onSelect).toHaveBeenCalledWith(2);
  });

  it("starts a new game from the drawer", () => {
    const { onNewGame } = setup();

    fireEvent.click(screen.getByRole("button", { name: "New game" }));
    expect(onNewGame).toHaveBeenCalledTimes(1);
  });

  it("collapses from the edge control on tablet widths", () => {
    mockTablet();
    const onToggleCollapsed = vi.fn();

    render(
      <GamesDrawer
        mobileOpen={false}
        groups={groups}
        activeId={1}
        devMode={false}
        collapsed={false}
        onToggleCollapsed={onToggleCollapsed}
        onClose={vi.fn()}
        onSelect={vi.fn()}
        onNewGame={vi.fn()}
        onToggleDevMode={vi.fn()}
        onResetAll={vi.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Collapse games list" })
    );
    expect(onToggleCollapsed).toHaveBeenCalledTimes(1);
  });

  it("hides the list when collapsed on tablet widths", () => {
    mockTablet();

    render(
      <GamesDrawer
        mobileOpen={false}
        groups={groups}
        activeId={1}
        devMode={false}
        collapsed
        onToggleCollapsed={vi.fn()}
        onClose={vi.fn()}
        onSelect={vi.fn()}
        onNewGame={vi.fn()}
        onToggleDevMode={vi.fn()}
        onResetAll={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "Expand games list" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Show Alpha" })
    ).not.toBeInTheDocument();
  });

  it("toggles color mode from the drawer footer", () => {
    const toggle = vi.fn();

    render(
      <ColorModeContext.Provider value={{ mode: "light", toggle }}>
        <GamesDrawer
          mobileOpen
          groups={groups}
          activeId={1}
          devMode={false}
          onClose={vi.fn()}
          onSelect={vi.fn()}
          onNewGame={vi.fn()}
          onToggleDevMode={vi.fn()}
          onResetAll={vi.fn()}
        />
      </ColorModeContext.Provider>
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark mode" })
    );
    expect(toggle).toHaveBeenCalledTimes(1);
  });

  it("exposes developer mode and reset from settings", () => {
    const { onToggleDevMode, onResetAll } = setup();

    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Developer mode/ }));
    expect(onToggleDevMode).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Reset all data/ }));
    expect(onResetAll).toHaveBeenCalledTimes(1);
  });
});
