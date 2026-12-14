import {
  weekdayOf,
  zonedInstant,
  zonedParts,
} from "@/lib/operator-timezone";
import type { Expense, Person } from "./types";

/**
 * Pure read models over a list of expenses. Nothing here reaches for the clock:
 * the caller passes `now`, so every number is reproducible in a test and the
 * same function serves both the live page and a fixed-date unit test.
 *
 * Expenses are stored as UTC instants. Cycles, weeks, months and years are cut
 * on the wall clock of `timeZone`, the viewer's zone on the page, so an expense
 * at 9pm on New Year's Eve in Toronto counts in December. UTC is the default
 * only so a caller that doesn't care gets a stable answer.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

const sumCents = (expenses: Expense[]): number =>
  expenses.reduce((total, e) => total + e.amountCents, 0);

/** Total cents spent within the last N days of `now`. */
export function lastNDaysTotal(
  expenses: Expense[],
  now: Date,
  n: number,
): number {
  const cutoff = now.getTime() - n * DAY_MS;
  return sumCents(
    expenses.filter((e) => new Date(e.occurredAt).getTime() >= cutoff),
  );
}

/**
 * The instant the current billing cycle started: midnight in `timeZone` on the
 * most recent `cycleStartDay` at or before `now`, dropping back to last month
 * when `now` is earlier in the month than the start day.
 */
export function cycleStart(
  now: Date,
  cycleStartDay: number,
  timeZone: string = "UTC",
): Date {
  const { year, month, day } = zonedParts(now, timeZone);
  const monthOffset = day >= cycleStartDay ? 0 : -1;
  return zonedInstant(year, month + monthOffset, cycleStartDay, 0, timeZone);
}

/** The expenses in the current billing cycle, plus the cycle's start and total. */
export function currentCycle(
  expenses: Expense[],
  now: Date,
  cycleStartDay: number,
  timeZone: string = "UTC",
): { start: Date; expenses: Expense[]; totalCents: number } {
  const start = cycleStart(now, cycleStartDay, timeZone);
  const inCycle = expenses.filter(
    (e) => new Date(e.occurredAt).getTime() >= start.getTime(),
  );
  return { start, expenses: inCycle, totalCents: sumCents(inCycle) };
}

/** Total cents per category, largest first. */
export function categorySplits(
  expenses: Expense[],
): { categoryId: string; totalCents: number }[] {
  const totals = new Map<string, number>();
  for (const e of expenses) {
    totals.set(e.categoryId, (totals.get(e.categoryId) ?? 0) + e.amountCents);
  }
  return [...totals.entries()]
    .map(([categoryId, totalCents]) => ({ categoryId, totalCents }))
    .sort((a, b) => b.totalCents - a.totalCents);
}

/** The three granularities the historical view rolls up to. */
export type Granularity = "week" | "month" | "year";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * The start of the period `date` falls in: local midnight in `timeZone`. Weeks
 * start on Monday.
 */
export function periodStart(
  date: Date,
  g: Granularity,
  timeZone: string = "UTC",
): Date {
  const parts = zonedParts(date, timeZone);
  const { year, month, day } = parts;
  if (g === "year") return zonedInstant(year, 1, 1, 0, timeZone);
  if (g === "month") return zonedInstant(year, month, 1, 0, timeZone);
  const weekday = (weekdayOf(parts) + 6) % 7; // Monday = 0
  return zonedInstant(year, month, day - weekday, 0, timeZone);
}

/**
 * Move `start` forward (or back, if n is negative) by n whole periods, on the
 * calendar of `timeZone`, so a month is a month even when the clocks change.
 */
export function addPeriods(
  start: Date,
  g: Granularity,
  n: number,
  timeZone: string = "UTC",
): Date {
  const { year, month, day } = zonedParts(start, timeZone);
  if (g === "year") return zonedInstant(year + n, 1, 1, 0, timeZone);
  if (g === "month") return zonedInstant(year, month + n, 1, 0, timeZone);
  return zonedInstant(year, month, day + n * 7, 0, timeZone);
}

/** A human label for the period beginning at `start`, read in `timeZone`. */
function periodLabel(start: Date, g: Granularity, timeZone: string): string {
  const { year, month, day } = zonedParts(start, timeZone);
  if (g === "year") return String(year);
  const name = MONTHS[month - 1];
  if (g === "month") return `${name} ${year}`;
  return `Wk of ${name} ${day}`;
}

/** One rolled-up period: when it starts, its label, and the cents in it. */
export type PeriodTotal = { start: string; label: string; totalCents: number };

/**
 * The last `count` periods ending with the one `now` falls in, oldest first —
 * the shape a small bar chart reads straight down. Each bucket sums the
 * expenses whose timestamp lands in its half-open window.
 */
export function historicalTotals(
  expenses: Expense[],
  now: Date,
  g: Granularity,
  count: number,
  timeZone: string = "UTC",
): PeriodTotal[] {
  const current = periodStart(now, g, timeZone);
  return Array.from({ length: count }, (_, i) => {
    const start = addPeriods(current, g, i - (count - 1), timeZone);
    const end = addPeriods(start, g, 1, timeZone);
    const totalCents = sumCents(
      expenses.filter((e) => {
        const t = new Date(e.occurredAt).getTime();
        return t >= start.getTime() && t < end.getTime();
      }),
    );
    return {
      start: start.toISOString(),
      label: periodLabel(start, g, timeZone),
      totalCents,
    };
  });
}

/** The current period against the one before it, with a delta and percentage. */
export function periodComparison(
  expenses: Expense[],
  now: Date,
  g: Granularity,
  timeZone: string = "UTC",
): { currentCents: number; previousCents: number; deltaCents: number; deltaPct: number | null } {
  const [previous, current] = historicalTotals(expenses, now, g, 2, timeZone);
  const deltaCents = current.totalCents - previous.totalCents;
  return {
    currentCents: current.totalCents,
    previousCents: previous.totalCents,
    deltaCents,
    deltaPct:
      previous.totalCents > 0
        ? Math.round((deltaCents / previous.totalCents) * 100)
        : null,
  };
}

/** Total cents per person, largest first, named from the people list. */
export function personSplits(
  expenses: Expense[],
  people: Person[],
): { personId: string; name: string; totalCents: number }[] {
  const nameOf = new Map(people.map((p) => [p.id, p.name]));
  const totals = new Map<string, number>();
  for (const e of expenses) {
    const shares =
      e.splits && e.splits.length > 0
        ? e.splits
        : [{ personId: e.personId, amountCents: e.amountCents }];
    for (const share of shares) {
      totals.set(share.personId, (totals.get(share.personId) ?? 0) + share.amountCents);
    }
  }
  return [...totals.entries()]
    .map(([personId, totalCents]) => ({
      personId,
      name: nameOf.get(personId) ?? "Unknown",
      totalCents,
    }))
    .sort((a, b) => b.totalCents - a.totalCents);
}
