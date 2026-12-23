import { describe, expect, it } from "vitest";
import { formatNaira, parseNaira } from "./money";

describe("formatNaira", () => {
  it.each([
    [0, "₦0.00"],
    [5, "₦0.05"],
    [1999, "₦19.99"],
    [5000000, "₦50,000.00"],
    [325000000, "₦3,250,000.00"],
    [-250000, "-₦2,500.00"],
  ])("formats %i kobo as %s", (kobo, text) => {
    expect(formatNaira(kobo)).toBe(text);
  });
});

describe("parseNaira", () => {
  it.each([
    ["50000", 5000000],
    ["50,000.00", 5000000],
    ["₦ 1,234,567.8", 123456780],
    ["19.99", 1999],
    ["1.1", 110],
    ["5.", 500],
    ["0", 0],
  ])("reads %s as %i kobo", (text, kobo) => {
    expect(parseNaira(text)).toBe(kobo);
  });

  it.each(["", "abc", "-5", "1.234", "1,5", "1,50", "5.000,00", "1.2.3", "1e5", "99999999999999999"])(
    "refuses %j",
    (text) => {
      expect(parseNaira(text)).toBeNull();
    },
  );
});
