import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TextField } from "@/components/ui/text-field";

describe("TextField", () => {
  it("ties its label and hint to the input", () => {
    render(<TextField label="Phone (optional)" hint="So the manager can reach you." />);
    const input = screen.getByLabelText("Phone (optional)");
    expect(input).toHaveAccessibleDescription("So the manager can reach you.");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("replaces the hint with the error and marks the input invalid", () => {
    render(<TextField label="Email" hint="We send your receipt here." error="Enter a full email address." />);
    const input = screen.getByLabelText("Email");
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Enter a full email address.");
    expect(screen.queryByText("We send your receipt here.")).not.toBeInTheDocument();
  });
});
