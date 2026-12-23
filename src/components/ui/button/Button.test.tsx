import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("ignores clicks and form submits while loading, and keeps its label", async () => {
    const onClick = vi.fn();
    const onSubmit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <input aria-label="Name" />
        <Button type="submit" loading onClick={onClick}>
          Getting your account number…
        </Button>
      </form>,
    );

    const button = screen.getByRole("button", { name: "Getting your account number…" });
    fireEvent.click(button);
    await userEvent.type(screen.getByLabelText("Name"), "Tunde{Enter}");

    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-disabled", "true");
    button.focus();
    expect(button).toHaveFocus();
  });

  it("calls onClick when it isn't loading", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Pay</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Pay" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
