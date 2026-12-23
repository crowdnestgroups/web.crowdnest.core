import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PeopleCountPills, PeopleProgress, ProgressBar } from "@/components/ui/progress";

const countMarks = (svg: SVGElement, className: string) =>
  svg.querySelector(`.${className}`)!.getAttribute("d")!.match(/z/g)?.length ?? 0;

describe("PeopleProgress", () => {
  it("draws one mark per person, by status", () => {
    const { container } = render(<PeopleProgress paid={65} checking={2} review={1} unpaid={32} />);
    expect(
      screen.getByRole("img", {
        name: "65 of 100 people have paid, 2 checking, 1 needs review, 32 not paid yet",
      }),
    ).toBeInTheDocument();
    const layouts = container.querySelectorAll("svg");
    expect(layouts).toHaveLength(2);
    layouts.forEach((svg) => {
      expect(countMarks(svg, "fill-paid")).toBe(65);
      expect(countMarks(svg, "stroke-checking")).toBe(2);
      expect(countMarks(svg, "stroke-danger")).toBe(1);
      expect(countMarks(svg, "stroke-outline")).toBe(32);
    });
  });

  it("keeps marks at 200 people and switches to a bar at 201", () => {
    const { container, rerender } = render(<PeopleProgress paid={100} unpaid={100} />);
    expect(container.querySelector("svg")).toBeInTheDocument();
    rerender(<PeopleProgress paid={100} unpaid={101} />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "100 of 201 people have paid, 101 not paid yet" }),
    ).toBeInTheDocument();
  });

  it("draws nothing for an empty group", () => {
    const { container } = render(<PeopleProgress paid={0} unpaid={0} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("PeopleCountPills", () => {
  it("leaves out empty groups", () => {
    render(<PeopleCountPills paid={0} review={2} unpaid={98} />);
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "2 need review",
      "98 not paid yet",
    ]);
  });
});

describe("ProgressBar", () => {
  it.each([
    [1240000, 2000000, "62%"],
    [1999999, 2000000, "99%"],
    [3000000, 2000000, "100%"],
    [100, 0, "0%"],
  ])("fills %i of %i to %s", (value, max, width) => {
    render(<ProgressBar value={value} max={max} label="Raised" />);
    expect(screen.getByRole("img", { name: "Raised" }).firstChild).toHaveStyle({ width });
  });
});
