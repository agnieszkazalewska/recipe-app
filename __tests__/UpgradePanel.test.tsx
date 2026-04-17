import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UpgradePanel } from "../components/UpgradePanel";

describe("UpgradePanel", () => {
  const onAccept = jest.fn();
  const onSuggestDifferent = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("displays the suggested ingredient", () => {
    render(
      <UpgradePanel
        ingredient="parmesan"
        onAccept={onAccept}
        onSuggestDifferent={onSuggestDifferent}
        isLoading={false}
      />
    );
    expect(screen.getByText(/parmesan/i)).toBeInTheDocument();
  });

  it("calls onAccept when Accept button is clicked", async () => {
    render(
      <UpgradePanel
        ingredient="parmesan"
        onAccept={onAccept}
        onSuggestDifferent={onSuggestDifferent}
        isLoading={false}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: /accept/i }));
    expect(onAccept).toHaveBeenCalledTimes(1);
  });

  it("calls onSuggestDifferent when link is clicked", async () => {
    render(
      <UpgradePanel
        ingredient="parmesan"
        onAccept={onAccept}
        onSuggestDifferent={onSuggestDifferent}
        isLoading={false}
      />
    );
    await userEvent.click(screen.getByText(/suggest a different/i));
    expect(onSuggestDifferent).toHaveBeenCalledTimes(1);
  });

  it("disables buttons while loading", () => {
    render(
      <UpgradePanel
        ingredient="parmesan"
        onAccept={onAccept}
        onSuggestDifferent={onSuggestDifferent}
        isLoading={true}
      />
    );
    expect(screen.getByRole("button", { name: /accept/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /suggest a different/i })).toBeDisabled();
  });
});
