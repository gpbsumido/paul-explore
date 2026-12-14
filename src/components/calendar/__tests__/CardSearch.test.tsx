import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "@/test/server";
import CardSearch from "../CardSearch";

function renderSearch() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <CardSearch onSelectCard={() => {}} />
    </QueryClientProvider>,
  );
}

describe("CardSearch", () => {
  it("shows that it is searching while the request is out", async () => {
    let answer: () => void = () => {};
    const answered = new Promise<void>((resolve) => {
      answer = resolve;
    });
    server.use(
      http.get("/api/tcg/cards", async () => {
        await answered;
        return HttpResponse.json([{ id: "base1-4", localId: "4", name: "Charizard" }]);
      }),
    );
    renderSearch();

    await userEvent.type(screen.getByRole("combobox"), "char");

    expect(await screen.findByText("Searching cards…")).toBeInTheDocument();
    answer();
    expect(await screen.findByRole("option", { name: /Charizard/ })).toBeInTheDocument();
    expect(screen.queryByText("Searching cards…")).not.toBeInTheDocument();
  });
});
