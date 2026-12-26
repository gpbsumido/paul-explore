import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CalendarAboutContent from "./CalendarAboutContent";
import { CalendarChat } from "./sections/CalendarChat";

vi.mock("@/components/PageHeader", () => ({ default: () => null }));

describe("CalendarAboutContent", () => {
  it("renders the write-up heading and summary", () => {
    render(<CalendarAboutContent />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(document.body.textContent ?? "").toContain("Architecture overview");
  });

  it("composes the chat thread parts in order after the split", () => {
    render(<CalendarChat />);
    const body = document.body.textContent ?? "";
    const part1 = body.indexOf("so what did you actually build here");
    const part2 = body.indexOf(
      "what about the event detail page at /calendar/events/:id",
    );
    expect(part1).toBeGreaterThan(-1);
    expect(part2).toBeGreaterThan(part1);
  });

  it("carries the audit update, linked from the timeline", () => {
    render(<CalendarAboutContent />);
    expect(
      document.getElementById("update-2026-11-18-silent-failures"),
    ).not.toBeNull();
    expect(
      screen.getByRole("link", { name: /three failures that all looked fine/i }),
    ).toHaveAttribute("href", "#update-2026-11-18-silent-failures");
  });

  it("carries the overlap update, linked from the timeline", () => {
    render(<CalendarAboutContent />);
    expect(document.getElementById("update-2026-12-26-overlap")).not.toBeNull();
    expect(
      screen.getByRole("link", { name: /overlapping events drew on top of each other/i }),
    ).toHaveAttribute("href", "#update-2026-12-26-overlap");
  });

  it("carries the range-change update, linked from the timeline", () => {
    render(<CalendarAboutContent />);
    expect(document.getElementById("update-2026-12-26-range-change")).not.toBeNull();
    expect(
      screen.getByRole("link", { name: /the grid went back to an old month while the next one loaded/i }),
    ).toHaveAttribute("href", "#update-2026-12-26-range-change");
  });

  it("carries the month-view keyboard update, linked from the timeline", () => {
    render(<CalendarAboutContent />);
    expect(document.getElementById("update-2026-12-26-month-keyboard")).not.toBeNull();
    expect(
      screen.getByRole("link", { name: /month view had a keyboard handler nothing could reach/i }),
    ).toHaveAttribute("href", "#update-2026-12-26-month-keyboard");
  });
});
