import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CopyRow } from "@/components/ui/copy-row";
import { Toaster } from "@/components/ui/toast";

function setup() {
  const user = userEvent.setup();
  render(
    <>
      <CopyRow label="Account number" value="0123 456 789" copyValue="0123456789" />
      <Toaster />
    </>,
  );
  return { user, button: screen.getByRole("button", { name: "Copy account number" }) };
}

describe("CopyRow", () => {
  it("copies the plain value and says so", async () => {
    const { user, button } = setup();
    await user.click(button);
    expect(await navigator.clipboard.readText()).toBe("0123456789");
    expect(screen.getByRole("status")).toHaveTextContent("Account number copied");
  });

  it("says when the browser refuses", async () => {
    const { user, button } = setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(new Error("denied"));
    await user.click(button);
    expect(screen.getByRole("status")).toHaveTextContent("Couldn’t copy");
  });
});
