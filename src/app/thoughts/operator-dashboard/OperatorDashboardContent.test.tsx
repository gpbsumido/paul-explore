import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { TABS } from "@/lib/operator-detail";
import OperatorDashboardContent from "./OperatorDashboardContent";
import { THOUGHTS } from "@/app/_shared/featureData";
import { groupThoughts } from "@/app/_shared/thoughtCategories";

vi.mock("@/components/PageHeader", () => ({
  default: () => null,
}));

describe("OperatorDashboardContent", () => {
  it("renders the write-up heading", () => {
    render(<OperatorDashboardContent />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /operator dashboard/i,
      }),
    ).toBeInTheDocument();
  });

  it("groups the write-ups by kind, not only by date", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    for (const heading of [
      "Bugs found and fixed",
      "Tradeoffs taken knowingly",
      "Product and user experience",
      "Developer experience",
      "Performance",
    ]) {
      expect(body).toContain(heading);
    }
  });

  it("every link in the by-kind index points at a section that exists", () => {
    const { container } = render(<OperatorDashboardContent />);
    const index = container.querySelector("#by-kind");
    expect(index).not.toBeNull();

    const targets = [...(index?.querySelectorAll("a[href^='#']") ?? [])].map(
      (a) => a.getAttribute("href")?.slice(1) ?? "",
    );
    expect(targets.length).toBeGreaterThan(20);

    // A dead anchor in an index is worse than no index.
    for (const id of targets) {
      expect(container.querySelector(`#${id}`), `#${id}`).not.toBeNull();
    }
  });

  it("opens with the timeline, then how it works today, then the entries", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";

    const timeline = body.indexOf("Newest first");
    const overview = body.indexOf("How it works today");
    const handoff = body.indexOf("Everything below is how it got here");
    // The entry titles appear twice: once as a timeline link, once as the
    // section heading. The second one is the section, so search past the handoff.
    const firstEntry = body.indexOf(
      "Locking the writes without making anyone log in",
      handoff,
    );

    expect(timeline).toBeGreaterThan(-1);
    expect(overview).toBeGreaterThan(timeline);
    expect(handoff).toBeGreaterThan(overview);
    expect(firstEntry).toBeGreaterThan(handoff);
  });

  it("describes the current state of all three features in the overview", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    const overview = body.indexOf("How it works today");
    const handoff = body.indexOf("Everything below is how it got here");
    const section = body.slice(overview, handoff);

    expect(section).toMatch(/Restocking is a session, not a button/);
    expect(section).toMatch(/Promotions run and then report back/);
    expect(section).toMatch(/timezone/i);
    expect(section).toMatch(/no account/);
  });

  /**
   * This used to assert /seven tabs/. A tab was added, the prose was not
   * updated, and the test went on guaranteeing the wrong number -- the check
   * was pinned to the sentence rather than to the thing the sentence is about.
   *
   * Naming every tab in TABS is the claim worth making, and it fails the day
   * a tab is added instead of freezing the count that was true when written.
   */
  it("names every store detail tab the app actually has", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    const overview = body.indexOf("How it works today");
    const handoff = body.indexOf("Everything below is how it got here");
    const section = body.slice(overview, handoff);

    const missing = TABS.filter((tab) => !section.includes(tab.label));
    expect(missing.map((tab) => tab.label)).toEqual([]);
  });

  it("carries a dated continuation section for today's update", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/July 31, 2026/);
    expect(body).toMatch(/continuation/i);
  });

  it("has a timeline at the top linking down to the update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /running the store: arrangement, sales history, tax calculator/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-07-31");
  });

  it("has a timeline entry linking to the maintainability update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /a maintainability pass: factoring the read hooks and splitting this write-up/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-05-maintainability");
  });

  it("documents the maintainability pass: the hook factory and the split", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/useOperatorResource/);
    expect(body).toMatch(/not a magic string/);
    expect(body).toMatch(/polling tiers stay as explicit/);
    expect(body).toMatch(/5,113 lines in one file/);
    expect(body).toMatch(/byte-identical/);
  });

  it("links the maintainability update to the refactor write-up", () => {
    const { container } = render(<OperatorDashboardContent />);
    const section = container.querySelector(
      "#update-2026-08-05-maintainability",
    );
    expect(section).not.toBeNull();
    const hrefs = [...(section?.querySelectorAll("a") ?? [])].map((a) =>
      a.getAttribute("href"),
    );
    expect(hrefs).toContain("/thoughts/refactor-pass");
  });

  it("documents the tax-to-remit summary", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/summarizeRemittance/);
    expect(body).toMatch(/how much do I owe/i);
  });

  it("has a timeline entry linking to the interactive-planogram update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /interactive planogram: rearrange slots and re-sync sensors/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-07-31-planogram");
  });

  it("documents the interactive planogram: reorder, re-sync, and persistence", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/moveSlot/);
    expect(body).toMatch(/assemblePlanogram/);
    expect(body).toMatch(/Re-sync/);
    expect(body).toMatch(/persist/i);
  });

  it("has a timeline entry linking to the sales-analytics update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /sales analytics: day\/week\/month\/year, per store and fleet/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-07-31-analytics");
  });

  it("documents the sales analytics: ranges and the fleet rollup", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/salesByPeriod/);
    expect(body).toMatch(/aggregateFleetSales/);
    expect(body).toMatch(/sales-analytics/);
  });

  it("explains how calls are kept low and performant", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/one request/i);
    expect(body).toMatch(/zero requests/i);
    expect(body).toMatch(/optimistic/i);
  });

  it("has a timeline entry linking to the planogram-boxes update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /planogram boxes: move products into empty spots/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-07-31-boxes");
  });

  it("documents the planogram boxes model and moveToBox", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/moveToBox/);
    expect(body).toMatch(/empty box/i);
  });

  it("has a timeline entry linking to the backend-wiring update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /making it real: wiring the dashboard to a database/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-01-backend");
  });

  it("documents the BFF wiring to portfolio_api and the fallback", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/portfolio_api/);
    expect(body).toMatch(/operator-bff\.ts/);
    expect(body).toMatch(/falls back/i);
  });

  it("has a timeline entry linking to the pricing update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /pricing & promotions: a profit calculator per store/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-pricing");
  });

  it("documents the pricing calculator helpers and the derive-not-store choice", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/summarizePricing/);
    expect(body).toMatch(/promoPrice/);
    expect(body).toMatch(/volume holds/i);
  });

  it("documents the profit calculator: assumed margin and below-cost guard", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/summarizeProfit/);
    expect(body).toMatch(/gross margin/i);
    expect(body).toMatch(/below cost/i);
  });

  it("documents the timezone fix: the bug, the DST cases, and the fleet tradeoff", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/Micromart/);
    expect(body).toMatch(/8pm the previous evening/);
    expect(body).toMatch(/23 hours long/);
    expect(body).toMatch(/AT TIME ZONE/);
    expect(body).toMatch(/formatToParts/);
  });

  it("explains why the fleet chart picks a single timezone", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/partition of time/);
    expect(body).toMatch(/makes the number honest/);
  });

  it("documents the restock work: the fiction, the session, the 409", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/is a fiction/);
    expect(body).toMatch(/counted_qty/);
    expect(body).toMatch(/409/);
    expect(body).toMatch(/inventory is never written directly/i);
  });

  it("explains what happened to the old one-tap restock", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/six-step wizard/);
    expect(body).toMatch(/leaves the same trail as a walked shelf/);
  });

  it("documents the promotions work: derived status, no price mutation", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/price-update/);
    expect(body).toMatch(/No status column/);
    expect(body).toMatch(/No price mutation/);
    expect(body).toMatch(/before-and-after, not attribution/);
  });

  it("records paying back the mirrored-helper parity test debt", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/It exists now/);
    expect(body).toMatch(/just a comment/);
  });

  it("documents the migration ordering bug and the correction", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/42703/);
    expect(body).toMatch(/explicit column list/);
    expect(body).toMatch(/Expand\s+first, deploy second/);
  });

  it("records why auth was not added to the write endpoints", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/checkJwt/);
    expect(body).toMatch(/persisting nothing/);
    expect(body).toMatch(/rate limit/i);
  });

  it("owns up to getting the rate limiter wrong the first time", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/Then I got the limiter wrong/);
    expect(body).toMatch(/backend-for-frontend/);
    expect(body).toMatch(/trust proxy/);
  });

  it("documents closing the promotion performance loop", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/before and\s+during side by side/);
    expect(body).toMatch(/no baseline/);
    expect(body).toMatch(/Zod strips unknown keys silently/);
  });

  it("explains why migrations are not run automatically on deploy", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(
      /run migrations\s+automatically as part of the deploy/,
    );
    expect(body).toMatch(/safe to run\s+against the currently deployed code/);
  });

  it("documents the service token and what it does not solve", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/authenticates a service, not a person/);
    expect(body).toMatch(/same hardcoded string for everybody/);
    expect(body).toMatch(/bearer secret/);
    expect(body).toMatch(/rebuilt the exact fiction/);
    expect(body).toMatch(/A silent success is worse than an error/);
  });

  it("credits E2E with a bug every other layer was blind to", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/Not one of them\s+starts Next/);
    expect(body).toMatch(/written-but-never-run/);
  });

  it("names the test that could not fail", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(
      /test that cannot fail when\s+the thing it covers is broken is not a test/,
    );
  });

  it("says why an ignored test is worse than no test", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/an ignored test\s+is worse than no test/);
    expect(body).toMatch(/says out loud what it does not cover/);
  });

  it("distinguishes making a gap visible from closing it", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/a documented blind spot is still a blind spot/);
    expect(body).toMatch(/Only the second is a fix/);
  });

  it("treats a passing test as a claim worth checking", () => {
    render(<OperatorDashboardContent />);
    expect(document.body.textContent ?? "").toMatch(
      /a passing\s+test is a claim/,
    );
  });

  it("records that a partial fix is indistinguishable from a complete one", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(
      /a partial fix and a\s+complete one produce identical test output/,
    );
    expect(body).toMatch(
      /A guard nobody has watched fail is just another\s+claim/,
    );
  });

  it("says why a passing build still has to be read", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/Noise is not a property of output/);
    expect(body).toMatch(/the next unexpected line is worth the look/);
  });

  it("has a testing section covering every tier", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/How it is tested/);
    expect(body).toMatch(
      /what each layer\s+is structurally incapable of seeing/,
    );
  });

  it("records the infrastructure findings, not just the product ones", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/different pnpm majors/);
    expect(body).toMatch(/checked truthiness rather than\s+presence/);
    expect(body).toMatch(/whole \/64/);
  });

  it("records the write flow that was aimed at production", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(
      /luck standing in for a decision, and luck is not\s+a control/,
    );
    expect(body).toMatch(
      /scheduled write traffic\s+against the production database/,
    );
  });

  it("records validating releases against what is deployed", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(
      /green for reasons\s+unrelated to the thing it claims to check/,
    );
    expect(body).toMatch(/precisely when to fix it/);
  });

  it("records the pre-release gate that skipped releases", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/sat out the one merge that is actually a\s+release/);
    expect(body).toMatch(
      /correct in every situation except the one it\s+was named for/,
    );
  });

  it("names the CI trigger gap instead of quietly changing it", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/none of them ran CI\s+automatically/);
    expect(body).toMatch(/spending decision rather than a correctness one/);
  });

  it("orders the page: how it works, how it is tested, then the entries", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body.indexOf("How it works today")).toBeLessThan(
      body.indexOf("How it is tested"),
    );
    expect(body.indexOf("How it is tested")).toBeLessThan(
      body.indexOf("Everything below is how it got here"),
    );
  });

  it("says what the two parts below it are, in order", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/Below: the dev-thoughts timeline, in order/);
    expect(body).toMatch(/First the original build write-up/);
    expect(body).toMatch(/Then every dated update since,\s+newest first/);
  });

  it("puts the timeline intro immediately before the original write-up", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body.indexOf("Below: the dev-thoughts timeline")).toBeLessThan(
      body.indexOf("Why this exists"),
    );
  });

  it("dates every timeline row to match the entry it links to", () => {
    // These drifted: inserting a new entry put its title inside the previous
    // row, so every title sat against the wrong date and one entry was dated a
    // day that had not happened yet.
    const { container } = render(<OperatorDashboardContent />);
    const rows = container.querySelectorAll("ol li");
    expect(rows.length).toBeGreaterThan(5);

    const MONTHS: Record<string, string> = {
      "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
      "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
    };
    for (const row of rows) {
      const href = row.querySelector("a")?.getAttribute("href") ?? "";
      const m = href.match(/#update-\d{4}-(\d{2})-(\d{2})/);
      if (!m) continue;
      const expected = `${MONTHS[m[1]]} ${Number(m[2])}, 2026`;
      expect(row.textContent, `row for ${href}`).toContain(expected);
    }
  });

  it("orders the timeline newest first", () => {
    const { container } = render(<OperatorDashboardContent />);
    const dates = [...container.querySelectorAll("ol li a")]
      .map(
        (a) =>
          a.getAttribute("href")?.match(/#update-(\d{4}-\d{2}-\d{2})/)?.[1],
      )
      .filter((d): d is string => Boolean(d));

    expect(dates.length).toBeGreaterThan(5);
    expect([...dates]).toEqual([...dates].sort().reverse());
  });

  it("records that one bug had two causes and only one was fixed", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/fixing one copy feels exactly like\s+fixing the bug/);
    expect(body).toMatch(/a fix with a countdown on it/);
  });

  it("separates the three questions auth actually answers", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/can this caller write at all/);
    expect(body).toMatch(/which visitor is this/);
    expect(body).toMatch(/who is this, really/);
  });

  it("is honest that anonymous attribution is impossible, not just unbuilt", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(
      /cannot have both no login and trustworthy attribution/,
    );
    expect(body).toMatch(/definitional, not an engineering gap/);
    expect(body).toMatch(/waiting for a reason/);
  });

  it("has a timeline entry linking to the visitor-identity update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /three questions, three answers, and one that has none/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-03-visitor-identity");
  });

  it("explains why a silent zero costs more than an error", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/A zero is a claim/);
    expect(body).toMatch(/misplaced confidence/);
    expect(body).toMatch(/nobody has a support\s+channel by default/);
    expect(body).toMatch(/Loading is not knowing yet/);
  });

  it("has a timeline entry linking to the honest-states update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /a zero is a claim, and i was making it by accident/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-honest-states");
  });

  it("sorts the bugs into real ones and fixture artefacts", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/A live deployment hits these too/);
    expect(body).toMatch(/Artefacts of faking it/);
    expect(body).toMatch(
      /two screens\s+describing the same shelf and disagreeing/,
    );
  });

  it("names the habit the fixtures trained, not just the bugs", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/treat every failure as survivable/);
    expect(body).toMatch(/turns a loud failure into a quiet lie/);
  });

  it("has a timeline entry linking to the real-vs-fixture update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /which of these bugs would a real operator have hit/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-real-vs-fake");
  });

  it("frames the auth choice around who the demo is actually for", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/somebody\s+evaluating my work/);
    expect(body).toMatch(/hiring manager with ten minutes/);
    expect(body).toMatch(/different threat model from a product/);
  });

  it("records the seed and fallback-test cleanups", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/same sandwich\s+three times/);
    expect(body).toMatch(/three separate plans and written it zero times/);
  });

  it("has a timeline entry linking to the service-token update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /locking the writes without making anyone log in/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-service-token");
  });

  it("has a timeline entry linking to the hardening update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /the bit before merging, where i found out i was wrong/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-hardening");
  });

  it("has a timeline entry linking to the promotions update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /promotions: my calculator could predict/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-promotions");
  });

  it("has a timeline entry linking to the restocking update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /restocking: my one button was a fiction/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-restocking");
  });

  it("has a timeline entry linking to the timezone update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /timezones: i went looking for a missing feature/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-timezones");
  });

  it("has a timeline entry linking to the alert-history update", () => {
    render(<OperatorDashboardContent />);
    const link = screen.getByRole("link", {
      name: /alert history, analytics, and keeping the demo honest/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-08-02-alerts");
  });

  it("documents the offline fix, the re-seed, and the alert history", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/always offline/i);
    expect(body).toMatch(/re-seed/i);
    expect(body).toMatch(/summarizeAlerts/);
  });

  it("documents the store-arrangement slot addressing and refill run", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/slotLabelFor/);
    expect(body).toMatch(/getRefillList/);
    expect(body).toMatch(/refill run/i);
  });

  it("documents the sales history helpers and route", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/summarizeSales/);
    expect(body).toMatch(/topSellingProducts/);
    expect(body).toMatch(/salesByDay/);
    expect(body).toMatch(/\/api\/operator\/stores\/\[storeId\]\/sales/);
  });

  it("documents the Canadian tax logic and the derive-not-store decision", () => {
    render(<OperatorDashboardContent />);
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/GST\/HST\/PST/);
    expect(body).toMatch(/9\.975%/);
    expect(body).toMatch(/computeTax/);
    expect(body).toMatch(/derived from the sales data/i);
  });
});

describe("operator-dashboard write-up registration", () => {
  it("is listed in the Features category", () => {
    const group = groupThoughts(THOUGHTS).find((g) => g.name === "Features");
    expect(
      group?.items.some((t) => t.href === "/thoughts/operator-dashboard"),
    ).toBe(true);
  });

  it("has a timeline entry linking to the write-fallback and resume update", () => {
    render(<OperatorDashboardContent />);
    expect(
      document.getElementById("update-2026-11-18-writes-and-resume"),
    ).not.toBeNull();
    const link = screen.getByRole("link", {
      name: /the fallback that turned refusals into successes/i,
    });
    expect(link).toHaveAttribute("href", "#update-2026-11-18-writes-and-resume");
  });

  it("has a timeline entry linking to the outage-as-empty update", () => {
    render(<OperatorDashboardContent />);
    expect(document.getElementById("update-2026-12-26-outage-empty")).not.toBeNull();
    const links = screen.getAllByRole("link", { name: /two lists that still read an outage as empty/i });
    expect(links.some((a) => a.getAttribute("href") === "#update-2026-12-26-outage-empty")).toBe(true);
  });

  it("has a timeline entry linking to the tax-months update", () => {
    render(<OperatorDashboardContent />);
    expect(document.getElementById("update-2026-12-26-tax-months")).not.toBeNull();
    const links = screen.getAllByRole("link", { name: /the tax tab moved to your own time zone/i });
    expect(links.some((a) => a.getAttribute("href") === "#update-2026-12-26-tax-months")).toBe(true);
  });
});
