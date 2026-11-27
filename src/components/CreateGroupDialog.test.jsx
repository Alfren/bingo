import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import CreateGroupDialog from "./CreateGroupDialog";

const renderDialog = () => {
  const onCreate = vi.fn();
  render(<CreateGroupDialog open onClose={() => {}} onCreate={onCreate} />);
  return { onCreate };
};

const fillForm = ({ name = "Team A", min = "1", count = "5" } = {}) => {
  fireEvent.change(screen.getByLabelText("Game name"), {
    target: { value: name },
  });
  fireEvent.change(screen.getByLabelText("Lowest number"), {
    target: { value: min },
  });
  fireEvent.change(screen.getByLabelText("How many numbers"), {
    target: { value: count },
  });
};

describe("CreateGroupDialog", () => {
  it("keeps create disabled until the form is valid", () => {
    renderDialog();
    const button = screen.getByRole("button", { name: "Create game" });

    expect(button).toBeDisabled();

    fillForm();
    expect(button).toBeEnabled();
  });

  it("does not allow a game with zero numbers", () => {
    renderDialog();
    fillForm({ count: "0" });

    expect(screen.getByRole("button", { name: "Create game" })).toBeDisabled();
  });

  it("submits the entered values", () => {
    const { onCreate } = renderDialog();
    fillForm({ name: "Team A", min: "1", count: "5" });
    fireEvent.click(screen.getByRole("button", { name: "Create game" }));

    expect(onCreate).toHaveBeenCalledWith({
      groupName: "Team A",
      groupCount: "5",
      groupMin: "1",
    });
  });

  it("fills the form from a quick-start preset", () => {
    renderDialog();
    fireEvent.change(screen.getByLabelText("Game name"), {
      target: { value: "Friday night" },
    });
    fireEvent.click(screen.getByRole("button", { name: "75-ball" }));

    expect(screen.getByLabelText("Lowest number")).toHaveValue(1);
    expect(screen.getByLabelText("How many numbers")).toHaveValue(75);
    expect(screen.getByRole("button", { name: "Create game" })).toBeEnabled();
  });
});
