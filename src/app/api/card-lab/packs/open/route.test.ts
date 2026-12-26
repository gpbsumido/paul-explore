import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/upstream", async () => {
  const actual = await vi.importActual<typeof import("@/lib/upstream")>("@/lib/upstream");
  return { ...actual, fetchUpstream: vi.fn() };
});
vi.mock("@/lib/auth0", () => ({
  auth0: { getAccessToken: vi.fn(), getSession: vi.fn() },
}));
vi.mock("@/lib/espn-nightly", () => ({ loadNightlySlate: vi.fn() }));
vi.mock("@/lib/espn-nfl", () => ({ loadNflWeek: vi.fn(), loadNflSeason: vi.fn() }));

import { NextRequest } from "next/server";
import { fetchUpstream } from "@/lib/upstream";
import { auth0 } from "@/lib/auth0";
import { loadNightlySlate } from "@/lib/espn-nightly";
import { loadNflWeek, loadNflSeason } from "@/lib/espn-nfl";
import { fantasyLeagueUrl } from "@/lib/espn-performances";
import type { GeneratedCard } from "@/lib/fantasy-cards";
import { POST } from "./route";
import { forgiveUnexpectedOutput } from "@/test/unexpectedOutput";

/**
 * The rip regenerates the slate on the server so the client can't choose its
 * own pool. It has to regenerate the slate the page is showing, though, and it
 * didn't: the page honours ?season= and builds an NBA season view from the
 * fantasy league, while the rip always used 2025 and always the nightly slate.
 * Every pack in season mode or for another year came out of a different pool
 * from the one on screen.
 */
const rip = (body: unknown) =>
  POST(
    new NextRequest("http://localhost/api/card-lab/packs/open", {
      method: "POST",
      body: JSON.stringify(body),
    }),
    undefined,
  );

const emptySlate = { cards: [], error: false, date: "2024-04-17", week: 1, latestWeek: 1 };

/** A common NBA card, with the fields the draw never reads filled in. */
function buildCard(playerId: number): GeneratedCard {
  return {
    id: `nba-${playerId}-2024-04-17`,
    playerId,
    playerName: `Player ${playerId}`,
    points: 20,
    periodId: "2024-04-17",
    sport: "nba",
    rarity: "common",
    title: `Player ${playerId} · 20 PTS`,
    subtitle: "Apr 17",
    imageUrl: "",
    boosts: [],
  };
}

// The default slate has cards in it. The tests that only check which loader ran
// used to hand back an empty one, so each of them also ran the route's "empty
// pool" branch and logged an error nobody was reading.
const slateWithCards = { ...emptySlate, cards: [1, 2, 3, 4, 5, 6, 7, 8].map(buildCard) };

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(auth0.getAccessToken).mockResolvedValue({ token: "t", expiresAt: 0 });
  vi.mocked(loadNightlySlate).mockResolvedValue(slateWithCards);
  vi.mocked(loadNflWeek).mockResolvedValue(slateWithCards);
  vi.mocked(loadNflSeason).mockResolvedValue(slateWithCards);
  vi.mocked(fetchUpstream).mockResolvedValue({
    ok: true,
    response: new Response(JSON.stringify({}), { status: 200 }),
  });
});

describe("POST /api/card-lab/packs/open draws from the slate on screen", () => {
  it("rips an NBA season view from the fantasy league, for that season", async () => {
    await rip({ sport: "nba", mode: "season", season: "2024" });

    expect(loadNightlySlate).not.toHaveBeenCalled();
    expect(vi.mocked(fetchUpstream).mock.calls[0][0]).toBe(fantasyLeagueUrl("nba", "2024"));
    // This one reads the fantasy league through the real loader, and the mocked
    // answer is an empty object, so the pool really is empty and the route says so.
    expect(forgiveUnexpectedOutput()).toEqual([
      expect.stringContaining("[card-lab open] empty pool"),
    ]);
  });

  it("rips a nightly slate from the season asked for", async () => {
    await rip({ sport: "nba", mode: "nightly", season: "2024", date: "2024-04-17" });

    expect(loadNightlySlate).toHaveBeenCalledWith(
      expect.objectContaining({ season: "2024", date: "2024-04-17" }),
    );
  });

  it("rips an NFL week from the season asked for", async () => {
    await rip({ sport: "nfl", mode: "nightly", season: "2024", week: 3 });

    expect(loadNflWeek).toHaveBeenCalledWith({ season: "2024", week: 3 });
  });

  it("still defaults to the current season when none is sent", async () => {
    await rip({ sport: "nfl", mode: "season" });

    expect(loadNflSeason).toHaveBeenCalledWith({ season: "2025" });
  });

  it("rejects a season that isn't a year", async () => {
    const res = await rip({ sport: "nba", season: "../x" });

    expect(res.status).toBe(400);
    expect(loadNightlySlate).not.toHaveBeenCalled();
  });
});

describe("POST /api/card-lab/packs/open ripping a pack", () => {
  const pool = [1, 2, 3, 4, 5, 6, 7, 8].map(buildCard);

  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(loadNightlySlate).mockResolvedValue({ ...emptySlate, cards: pool });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("draws five distinct cards from the slate and sends the same five to the card API", async () => {
    const res = await rip({ sport: "nba", mode: "nightly" });
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.cards).toHaveLength(5);
    expect(new Set(body.cards.map((c: GeneratedCard) => c.id)).size).toBe(5);
    expect(body.cards.every((c: GeneratedCard) => pool.some((p) => p.id === c.id))).toBe(true);

    const [url, init] = vi.mocked(fetchUpstream).mock.calls[0];
    expect(url).toContain("/api/tcg/packs/open");
    expect(init?.headers).toMatchObject({ Authorization: "Bearer t" });
    expect(JSON.parse(String(init?.body))).toEqual({ cards: body.cards });
  });

  it("refuses with 409 and charges nothing when the slate has no cards", async () => {
    vi.mocked(loadNightlySlate).mockResolvedValue(emptySlate);

    const res = await rip({ sport: "nba", mode: "nightly" });

    expect(res.status).toBe(409);
    expect(fetchUpstream).not.toHaveBeenCalled();
  });

  it("answers 503 and charges nothing when the slate cannot be rebuilt", async () => {
    vi.mocked(loadNightlySlate).mockRejectedValue(new Error("espn down"));

    const res = await rip({ sport: "nba", mode: "nightly" });

    expect(res.status).toBe(503);
    expect(fetchUpstream).not.toHaveBeenCalled();
  });

  // The ESPN loaders never throw on an outage: fetchEspnJson turns a failed call
  // into null and the loader hands back { cards: [], error: true }. That has to
  // read as "couldn't rebuild", not as a slate with nothing in it.
  it.each([
    ["an NBA nightly slate", { sport: "nba", mode: "nightly" }, () => vi.mocked(loadNightlySlate)],
    ["an NFL week", { sport: "nfl", mode: "nightly", week: 3 }, () => vi.mocked(loadNflWeek)],
    ["an NFL season", { sport: "nfl", mode: "season" }, () => vi.mocked(loadNflSeason)],
  ] as const)(
    "answers 503, not 409, when ESPN can't be read for %s",
    async (_label, body, loader) => {
      loader().mockResolvedValue({ ...emptySlate, error: true });

      const res = await rip(body);

      expect(res.status).toBe(503);
      expect(fetchUpstream).not.toHaveBeenCalled();
    },
  );

  it("passes the backend's 402 for an empty wallet through, without the drawn cards", async () => {
    vi.mocked(fetchUpstream).mockResolvedValue({
      ok: true,
      response: new Response(JSON.stringify({ error: "Not enough coins" }), {
        status: 402,
      }),
    });

    const res = await rip({ sport: "nba", mode: "nightly" });

    expect(res.status).toBe(402);
    expect(await res.json()).toEqual({ error: "Not enough coins" });
  });

  it("answers 401 without drawing when there is no session", async () => {
    vi.mocked(auth0.getAccessToken).mockRejectedValue(new Error("no session"));

    const res = await rip({ sport: "nba", mode: "nightly" });

    expect(res.status).toBe(401);
    expect(loadNightlySlate).not.toHaveBeenCalled();
  });
});
