import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AmountField } from "@/components/ui/amount-field";

function setup(initial: number | null = null) {
  const onChange = vi.fn();
  function Form() {
    const [amountKobo, setAmountKobo] = useState(initial);
    return (
      <>
        <AmountField
          label="Amount"
          value={amountKobo}
          onChange={(next) => {
            onChange(next);
            setAmountKobo(next);
          }}
        />
        <button onClick={() => setAmountKobo(250000)}>Set 2,500</button>
      </>
    );
  }
  render(<Form />);
  return { onChange, input: screen.getByLabelText("Amount") };
}

describe("AmountField", () => {
  it("gives whole kobo and groups the digits on blur", async () => {
    const { input, onChange } = setup();
    await userEvent.type(input, "50000.5");
    expect(onChange).toHaveBeenLastCalledWith(5000050);
    await userEvent.tab();
    expect(input).toHaveValue("50,000.50");
  });

  it("drops the commas while editing, so adding a digit still reads as an amount", async () => {
    const { input, onChange } = setup(100000);
    expect(input).toHaveValue("1,000.00");
    await userEvent.click(input);
    expect(input).toHaveValue("1000.00");
    await userEvent.type(input, "0", { initialSelectionStart: 4, initialSelectionEnd: 4 });
    expect(onChange).toHaveBeenLastCalledWith(1000000);
  });

  it("keeps text it can't read, and gives null", async () => {
    const { input, onChange } = setup();
    await userEvent.type(input, "12abc");
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(input).toHaveValue("12abc");
  });

  it("can be cleared", async () => {
    const { input, onChange } = setup(100000);
    await userEvent.clear(input);
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(input).toHaveValue("");
  });

  it("shows a value set from outside", async () => {
    const { input } = setup();
    await userEvent.type(input, "abc");
    await userEvent.click(screen.getByRole("button", { name: "Set 2,500" }));
    expect(input).toHaveValue("2,500.00");
  });
});
