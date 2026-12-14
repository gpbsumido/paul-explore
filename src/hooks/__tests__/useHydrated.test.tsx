import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { useHydrated } from "../useHydrated";

function Probe() {
  return <p>{useHydrated() ? "client" : "server"}</p>;
}

describe("useHydrated", () => {
  it("is false when rendered on the server", () => {
    expect(renderToString(<Probe />)).toContain("server");
  });

  it("is true once rendered in the browser", () => {
    render(<Probe />);
    expect(screen.getByText("client")).toBeInTheDocument();
  });
});
