import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a token size next to a text colour", () => {
    expect(cn("text-h1 text-text-muted")).toBe("text-h1 text-text-muted");
  });

  it("lets a later token size, corner or shadow win", () => {
    expect(cn("text-body rounded-md shadow-slip", "text-amount-lg rounded-control shadow-raised")).toBe(
      "text-amount-lg rounded-control shadow-raised",
    );
  });
});
