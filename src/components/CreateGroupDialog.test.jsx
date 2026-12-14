import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import CreateGroupDialog from "./CreateGroupDialog";

const renderDialog = (existingNames = []) => {
  const onCreate = vi.fn();
  render(
    <CreateGroupDialog
      open
      onClose={() => {}}
      onCreate={onCreate}
      existingNames={existingNames}
    />
  );
  return { onCreate };
};

const fillForm = ({ name = "Team A", min = "1", count = "5" } = {}) => {
  fireEvent.change(screen.getByLabelText(/Game name/), {
    target: { value: name },
  });
  fireEvent.change(screen.getByLabelText(/Lowest number/), {
    target: { value: min },
  });
  fireEvent.change(screen.getByLabelText(/How many numbers/), {
    target: { value: count },
  });
};

describe("CreateGroupDialog", () => {
  it("explains what is missing in an incomplete form", () => {
    const { onCreate } = renderDialog();

    fireEvent.click(screen.getByRole("button", { name: "Create game" }));

    expect(onCreate).not.toHaveBeenCalled();
    expect(screen.getByText("Enter a game name.")).toBeInTheDocument();
    expect(screen.getByText("Enter the lowest number.")).toBeInTheDocument();
    expect(screen.getByText("Enter how many numbers.")).toBeInTheDocument();
  });

  it("explains why a zero-number game is invalid", () => {
    const { onCreate } = renderDialog();
    fillForm({ count: "0" });
    fireEvent.click(screen.getByRole("button", { name: "Create game" }));

    expect(onCreate).not.toHaveBeenCalled();
    expect(
      screen.getByText("Choose between 1 and 1000 numbers.")
    ).toBeInTheDocument();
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

  it("rejects duplicate names case-insensitively", () => {
    const { onCreate } = renderDialog(["Team A"]);
    fillForm({ name: "  team a  " });

    expect(screen.getByText(/already in use/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Create game" }));
    expect(onCreate).not.toHaveBeenCalled();
  });

  it("fills the form from a quick-start preset", () => {
    const { onCreate } = renderDialog();
    fireEvent.change(screen.getByLabelText(/Game name/), {
      target: { value: "Friday night" },
    });
    fireEvent.click(screen.getByRole("button", { name: "75-ball" }));

    expect(screen.getByLabelText(/Lowest number/)).toHaveValue(1);
    expect(screen.getByLabelText(/How many numbers/)).toHaveValue(75);

    fireEvent.click(screen.getByRole("button", { name: "Create game" }));
    expect(onCreate).toHaveBeenCalledTimes(1);
  });
});
