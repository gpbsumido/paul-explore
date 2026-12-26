import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import LoginRedirectContent from "./LoginRedirectContent";
import { THOUGHTS } from "@/app/_shared/featureData";
import { groupThoughts } from "@/app/_shared/thoughtCategories";

vi.mock("@/components/PageHeader", () => ({
  default: () => null,
}));

describe("LoginRedirectContent", () => {
  it("renders the write-up heading", () => {
    render(<LoginRedirectContent />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /landing back where i logged in from/i,
      }),
    ).toBeInTheDocument();
  });

  it("explains the returnTo fix at the proxy choke point", () => {
    render(<LoginRedirectContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/returnTo/);
    expect(body).toMatch(/Referer/);
    expect(body).toMatch(/same-origin/i);
  });

  it("explains the denied-consent toast", () => {
    render(<LoginRedirectContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/access_denied/);
    expect(body).toMatch(/authError=permissions/);
    expect(body).toMatch(/without granting permissions/i);
  });

  it("explains forcing a fresh prompt after a denial", () => {
    render(<LoginRedirectContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/prompt=login/);
    expect(body).toMatch(/who.s logging in/i);
  });

  it("explains the rolling session and timeout", () => {
    render(<LoginRedirectContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/six-hour/i);
    expect(body).toMatch(/authError=timeout/);
    // The timeout arms prompt=login: consent re-asks for scope, not identity,
    // so it never re-authenticated.
    expect(body).toMatch(/prompt=login/);
    expect(body).toMatch(/does not re-authenticate/);
  });
});

describe("login-redirect write-up registration", () => {
  it("is listed in the Architecture & Backend category", () => {
    const group = groupThoughts(THOUGHTS).find(
      (g) => g.name === "Architecture & Backend",
    );
    expect(
      group?.items.some((t) => t.href === "/thoughts/login-redirect"),
    ).toBe(true);
  });

  it("explains keeping the query string when a protected page sends you to log in", () => {
    render(<LoginRedirectContent />);
    expect(
      screen.getByRole("heading", { name: /a fourth bug at the same choke point/i }),
    ).toBeInTheDocument();
    expect(document.body.textContent ?? "").toMatch(/check-in\/display\?site=abc/);
  });
});
