import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import FieldOpsContent from "./FieldOpsContent";

vi.mock("@/components/PageHeader", () => ({ default: () => null }));

describe("FieldOpsContent", () => {
  it("renders the write-up heading", () => {
    render(<FieldOpsContent />);
    expect(
      screen.getByRole("heading", { level: 1, name: "A Field Console That Tells the Truth" }),
    ).toBeInTheDocument();
  });

  it("closes with what shipped and what is next", () => {
    render(<FieldOpsContent />);
    expect(screen.getByRole("heading", { name: /what I'd do now/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /next on this/i })).toBeInTheDocument();
  });

  it("records the camera tile rework as a dated update, with the wrong turn kept in", () => {
    render(<FieldOpsContent />);
    expect(
      screen.getByRole("heading", { name: /camera tile said it was receiving/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/NO SIGNAL, last frame/)).toBeInTheDocument();
  });

  it("records the move to a WebSocket as a dated update that says why SSE was not enough", () => {
    render(<FieldOpsContent />);
    expect(
      screen.getByRole("heading", { name: /reconnecting was never the missing part/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/since=100/)).toBeInTheDocument();
  });

  it("records the console fitting the window as a dated update, with the page heights pasted", () => {
    render(<FieldOpsContent />);
    expect(
      screen.getByRole("heading", { name: /alert queue pushed the map off the screen/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/pageHeight: 2761/)).toBeInTheDocument();
  });

  it("records the critical alert that could be pushed out of the queue as a dated update", () => {
    render(<FieldOpsContent />);
    expect(
      screen.getByRole("heading", { name: /critical alert could be pushed out of the queue/i }),
    ).toBeInTheDocument();
  });
});
