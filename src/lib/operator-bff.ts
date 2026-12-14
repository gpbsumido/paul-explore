// The BFF layer for the operator dashboard. It prefers the live portfolio_api
// operator service and falls back to the in-memory seed store when the service
// is unreachable, so the demo keeps working (and looks identical) whether or
// not the backend is running. Same pattern as the flags console.

import * as api from "@/lib/operator-client";
import * as seed from "@/lib/operator-data";
import type { RestockLineBody } from "@/lib/operator-restock-types";
import { InvalidSegmentError } from "@/lib/safeSegment";
import { fetchMayHaveLanded } from "@/lib/upstream";
import {
  OperatorServiceTokenError,
  OperatorUnavailableError,
} from "@/lib/operator-route-errors";
import { toAlertTrendData } from "@/lib/operator-chart-transforms";
import {
  averagePercent,
  fillRatio,
  LOW_STOCK_THRESHOLD,
} from "@/lib/operator-utils";
import {
  aggregateFleetSales,
  type SalesGranularity,
  type FleetSalesAnalytics,
} from "@/lib/operator-sales";
import { fleetBenchmarks, type FleetBenchmarks } from "@/lib/operator-planner";
import {
  fleetProductPerformance,
  daysForRange,
  type ProductPerformanceRow,
} from "@/lib/operator-product-performance";
import { fleetShrink, type FleetShrink } from "@/lib/operator-shrink";
import type { SearchIndexResponse } from "@/lib/operator-search";
import {
  summarizeFinance,
  FEE_MODEL,
  type FinanceResponse,
} from "@/lib/operator-finance";
import type {
  Store,
  InventoryItem,
  Alert,
  ActivityEvent,
  Sale,
  PlanogramSlot,
  RestockSession,
  RestockLine,
  Promotion,
  StoreSummary,
  FleetSummaryResponse,
} from "@/types/operator";

type RestockResult = { items: InventoryItem[]; activity: ActivityEvent };
type PlanogramUpdate = { boxes: PlanogramSlot[] } | { resyncItemId: string };

/**
 * Says out loud that a read fell back to the seed.
 *
 * This used to be silent, which is how a failing fleet-summary turned into
 * every store card showing 0% with nothing in any log to explain it. The store
 * list still came from the API with real ids while the summaries came from the
 * seed with different ones, so nothing matched and absent rendered as zero. The
 * fallback is still the right behaviour, it just should not be a secret.
 */
/**
 * Reads the seed for a store, or admits it cannot.
 *
 * The seed is keyed by the ids it made up, so it has nothing to say about a
 * real store UUID. Returning an empty list there is a lie with a plausible
 * shape: the tab renders "no data" and nobody suspects the backend.
 */
function seedForStore<T>(
  storeId: string,
  read: () => T | undefined,
  what: string,
): T {
  const value = seed.getStore(storeId) ? read() : undefined;
  if (value === undefined) throw new OperatorUnavailableError(what);
  return value;
}

function noteFallback(what: string, err: unknown): void {
  const reason = err instanceof Error ? err.message : String(err);
  console.warn(
    `[operator] ${what} fell back to seed data: ${reason}. The page will render, but it is not showing what the API holds.`,
  );
}

/** Whether the API answered that the thing asked for doesn't exist. */
function isNotFound(err: unknown): boolean {
  return err instanceof api.OperatorApiError && err.status === 404;
}

/**
 * A read that prefers the live API and falls back to the seed on any failure,
 * announcing the fallback under `label`. This is the shape every read below
 * shares: try the API, and on failure note it and return the seed's answer.
 * Reads are idempotent, so falling back is always safe.
 */
async function readWithFallback<T>(
  label: string,
  read: () => Promise<T>,
  fallback: () => T,
): Promise<T> {
  try {
    return await read();
  } catch (err) {
    // A malformed id is the caller's mistake, not an outage the seed can cover.
    if (err instanceof InvalidSegmentError) throw err;
    noteFallback(label, err);
    return fallback();
  }
}

// ---------------------------------------------------------------------------
// Reads — fall back to the seed on any failure (idempotent, so it is safe).
// ---------------------------------------------------------------------------

export function loadStores(): Promise<readonly Store[]> {
  return readWithFallback(
    "loadStores",
    () => api.fetchStores(),
    () => seed.getStores(),
  );
}

export function loadStore(storeId: string): Promise<Store | undefined> {
  return readWithFallback(
    "loadStore",
    () => api.fetchStore(storeId),
    () => seed.getStore(storeId),
  );
}

export function loadInventory(storeId: string): Promise<InventoryItem[]> {
  return readWithFallback(
    "loadInventory",
    () => api.fetchInventory(storeId),
    () => seedForStore(storeId, () => seed.getInventory(storeId), "inventory"),
  );
}

export function loadAlerts(storeId: string): Promise<Alert[]> {
  return readWithFallback(
    "loadAlerts",
    () => api.fetchAlerts(storeId),
    () => seedForStore(storeId, () => seed.getAlerts(storeId), "alerts"),
  );
}

export function loadActivity(storeId: string): Promise<ActivityEvent[]> {
  return readWithFallback(
    "loadActivity",
    () => api.fetchActivity(storeId),
    () =>
      seedForStore(
        storeId,
        () => seed.getActivity(storeId),
        "the activity feed",
      ),
  );
}

export function loadSales(storeId: string): Promise<Sale[]> {
  return readWithFallback(
    "loadSales",
    () => api.fetchSales(storeId),
    () => seedForStore(storeId, () => seed.getSales(storeId), "sales"),
  );
}

export function loadPlanogram(storeId: string): Promise<PlanogramSlot[]> {
  return readWithFallback(
    "loadPlanogram",
    () => api.fetchPlanogram(storeId),
    () =>
      seedForStore(storeId, () => seed.getPlanogram(storeId), "the planogram"),
  );
}

export function loadFleetSummary(): Promise<FleetSummaryResponse> {
  return readWithFallback(
    "loadFleetSummary",
    () => api.fetchFleetSummary(),
    () => computeFleetSummarySeed(),
  );
}

export async function loadSalesAnalytics(
  granularity: SalesGranularity,
  timeZone: string,
): Promise<FleetSalesAnalytics> {
  try {
    return await api.fetchSalesAnalytics(granularity, timeZone);
  } catch (err) {
    noteFallback("loadSalesAnalytics", err);
    return aggregateFleetSales(
      seed.getStores().map((store) => ({
        storeId: store.id,
        storeName: store.name,
        sales: seed.getSales(store.id) ?? [],
      })),
      granularity,
      new Date(),
      timeZone,
    );
  }
}


/**
 * Fleet-wide planner benchmarks: the mean price per item and mean items per
 * order across the fleet's sales history, or null when there are no sales.
 *
 * Aggregated here from the fleet's sales rather than proxied per store. A
 * benchmark is one coarse fleet-wide number, so fanning out a read per store
 * to build it would be N calls for a single average; the honest tradeoff is
 * that a production build would compute this in SQL in portfolio_api next to
 * the other aggregations, the same way fleet sales analytics already is.
 */
export async function loadPlannerBenchmarks(): Promise<FleetBenchmarks | null> {
  try {
    return await api.fetchPlannerBenchmarks();
  } catch (err) {
    noteFallback("loadPlannerBenchmarks", err);
    const sales = seed
      .getStores()
      .flatMap((store) => seed.getSales(store.id) ?? []);
    return fleetBenchmarks(sales);
  }
}

/**
 * Fleet-wide product performance over a range (7d/30d/90d): per-product units,
 * revenue, daily rate and a category-relative index across the whole fleet.
 *
 * Takes the range id straight through to the live endpoint rather than mapping
 * to a day count and back, so the two can't disagree on what "30d" means. The
 * seed fallback resolves the range to a window locally.
 *
 * Aggregated here from the fleet's sales and inventory, the same tradeoff as the
 * planner benchmarks: it is one cross-store rollup, and a per-store fan-out to
 * build it would be N calls where a production API would compute it in SQL.
 */
export async function loadProductPerformance(
  rangeId: string,
): Promise<readonly ProductPerformanceRow[]> {
  try {
    return await api.fetchProductPerformance(rangeId);
  } catch (err) {
    noteFallback("loadProductPerformance", err);
    const stores = seed.getStores();
    const sales = stores.flatMap((store) => seed.getSales(store.id) ?? []);
    const items = stores.flatMap((store) => seed.getInventory(store.id) ?? []);
    return fleetProductPerformance(items, sales, daysForRange(rangeId), new Date());
  }
}

/**
 * Fleet-wide shrink: reconciles every store's completed restock counts into
 * unexplained shrink versus reasoned loss, valued at each item's price.
 *
 * Same coarse-rollup tradeoff as the other fleet aggregations here: it walks the
 * seed's completed sessions rather than proxying, and a production build would
 * compute it in SQL in the API.
 */
export async function loadFleetShrink(): Promise<FleetShrink> {
  try {
    return await api.fetchShrinkSummary();
  } catch (err) {
    noteFallback("loadFleetShrink", err);
    const inputs = seed.getStores().map((store) => {
      const inventory = seed.getInventory(store.id) ?? [];
      const priceByItemId: Record<string, number> = {};
      for (const item of inventory) priceByItemId[item.id] = item.price;

      const lines = seed
        .listRestockSessions(store.id)
        .filter((session) => session.completedAt !== null)
        .flatMap((session) => seed.getRestockLines(session.id));

      return { storeId: store.id, storeName: store.name, lines, priceByItemId };
    });

    return fleetShrink(inputs);
  }
}

/**
 * The quick-search index: every store, and every distinct product name across
 * the fleet's inventory. Built here from the seed for the same reason as the
 * other rollups — one small payload the client can rank locally, where a
 * production build would expose a dedicated search endpoint.
 */
export async function loadSearchIndex(): Promise<SearchIndexResponse> {
  try {
    return await api.fetchSearchIndex();
  } catch (err) {
    noteFallback("loadSearchIndex", err);
    const stores = seed.getStores();

    const seenProduct = new Set<string>();
    const products: SearchIndexResponse["products"] = [];
    for (const store of stores) {
      for (const item of seed.getInventory(store.id) ?? []) {
        if (seenProduct.has(item.productName)) continue;
        seenProduct.add(item.productName);
        products.push({ name: item.productName, category: item.category });
      }
    }

    return {
      stores: stores.map((store) => ({
        id: store.id,
        name: store.name,
        status: store.status,
      })),
      products,
    };
  }
}

/**
 * Fleet finance: weekly payouts reconciled from every store's sales, with the
 * fee model surfaced so the breakdown is transparent. Aggregated in the BFF
 * from the seed, the same tradeoff as the other fleet rollups.
 */
export async function loadFinance(): Promise<FinanceResponse> {
  try {
    return await api.fetchFinance();
  } catch (err) {
    noteFallback("loadFinance", err);
    const stores = seed.getStores();
    const sales = stores.flatMap((store) => seed.getSales(store.id) ?? []);
    const { weeks, totals } = summarizeFinance(sales, stores.length, new Date());
    return { weeks: [...weeks], totals, fees: FEE_MODEL };
  }
}

/**
 * A write that prefers the live API and falls back to the seed only when the
 * API never answered.
 *
 * Once the API has answered, the seed has no business standing in. A 404 means
 * the target doesn't exist upstream, so it comes back as `undefined` and the
 * route answers 404. Any other status is the API's verdict on this write, and
 * a 2xx with an unreadable body means the write may already have applied, so
 * both go back to the route rather than being replayed against in-memory data
 * that would report a success nothing persisted.
 *
 * A write that ran out of time may have applied too, so it goes back to the
 * route the same way. So does a fetch that failed for any reason other than a
 * connection that was never made: a server can read the whole request and
 * then drop the socket, and that looks like `fetch failed` as well.
 *
 * A 401 or 403 is called out on its own: it means OPERATOR_SERVICE_TOKEN is
 * missing here or different from portfolio_api's, a misconfiguration rather
 * than a rejected write, so it gets a diagnosis instead of a bare status.
 */
async function writeWithFallback<T>(
  label: string,
  write: () => Promise<T>,
  fallback: () => T | undefined,
): Promise<T | undefined> {
  try {
    return await write();
  } catch (err) {
    if (err instanceof InvalidSegmentError) throw err;
    if (err instanceof api.OperatorApiError) {
      if (err.status === 401 || err.status === 403) {
        console.error(
          `[operator] the API rejected a write with ${err.status}. OPERATOR_SERVICE_TOKEN is likely unset here or different from the one portfolio_api expects. Not falling back to seed data, because that would make the write look like it succeeded.`,
        );
        throw new OperatorServiceTokenError(err.status);
      }
      if (err.status === 404) return undefined;
      throw err;
    }
    if (err instanceof api.OperatorContractError) throw err;
    if (err instanceof api.OperatorWriteTimeoutError) throw err;
    if (fetchMayHaveLanded(err)) {
      throw new api.OperatorWriteTimeoutError(label, "lost the connection before an answer came back");
    }
    noteFallback(label, err);
    return fallback();
  }
}

// ---------------------------------------------------------------------------
// Writes — fall back to the seed only when the API is down. The seed returns
// `undefined` for an id it doesn't know (e.g. a real backend UUID), so an
// unknown target still surfaces as a 404 at the route.
// ---------------------------------------------------------------------------

export async function applyRestock(
  storeId: string,
  itemIds: string[],
): Promise<RestockResult | undefined> {
  return writeWithFallback(
    "applyRestock",
    () => api.postRestock(storeId, itemIds),
    () => seed.restockItems(storeId, itemIds),
  );
}

export async function applyDismiss(
  alertId: string,
): Promise<Alert | undefined> {
  return writeWithFallback(
    "applyDismiss",
    () => api.patchDismiss(alertId),
    () => seed.dismissAlert(alertId),
  );
}

export async function applyPlanogramUpdate(
  storeId: string,
  update: PlanogramUpdate,
): Promise<PlanogramSlot[] | undefined> {
  return writeWithFallback(
    "applyPlanogramUpdate",
    () => api.patchPlanogram(storeId, update),
    () => "boxes" in update
      ? seed.setPlanogram(storeId, update.boxes)
      : seed.resyncPlanogramSlot(storeId, update.resyncItemId),
  );
}

// ---------------------------------------------------------------------------
// Seed-side aggregations, mirroring what the backend computes in SQL.
// ---------------------------------------------------------------------------

function computeFleetSummarySeed(): FleetSummaryResponse {
  const stores = seed.getStores();
  const allAlerts: Alert[] = [];

  let criticalAlerts = 0;
  let warningAlerts = 0;
  let lowStockItems = 0;
  let totalHealth = 0;
  let totalItems = 0;

  const summaries: StoreSummary[] = stores.map((store) => {
    const alerts = seed.getAlerts(store.id) ?? [];
    const inventory = seed.getInventory(store.id) ?? [];
    allAlerts.push(...alerts);

    const unacknowledged = alerts.filter((a) => !a.acknowledged);
    for (const a of unacknowledged) {
      if (a.severity === "critical") criticalAlerts++;
      if (a.severity === "warning") warningAlerts++;
    }

    let storeHealth = 0;
    for (const item of inventory) {
      totalItems++;
      const ratio = fillRatio(item);
      totalHealth += ratio;
      storeHealth += ratio;
      if (ratio < LOW_STOCK_THRESHOLD) lowStockItems++;
    }

    return {
      storeId: store.id,
      alertCount: unacknowledged.length,
      inventoryHealth: averagePercent(storeHealth, inventory.length),
      hasCritical: unacknowledged.some((a) => a.severity === "critical"),
      hasWarning: unacknowledged.some((a) => a.severity === "warning"),
    };
  });

  return {
    summaries,
    fleetStats: {
      criticalAlerts,
      warningAlerts,
      lowStockItems,
      avgInventoryHealth: averagePercent(totalHealth, totalItems),
    },
    alertTrend: [...toAlertTrendData(allAlerts)],
  };
}

// ---------------------------------------------------------------------------
// Restock sessions
//
// Same live-API-first, seed-fallback shape as every other call here, so the
// demo keeps working end to end when portfolio_api is unreachable.
// ---------------------------------------------------------------------------

export async function openRestockSession(
  storeId: string,
): Promise<RestockSession | undefined> {
  return writeWithFallback(
    "openRestockSession",
    () => api.postRestockSession(storeId),
    () => seed.openRestockSession(storeId),
  );
}

export function loadRestockSessions(
  storeId: string,
): Promise<RestockSession[]> {
  return readWithFallback(
    "loadRestockSessions",
    () => api.fetchRestockSessions(storeId),
    () =>
      seedForStore(storeId, () => seed.listRestockSessions(storeId), "restock sessions"),
  );
}

export async function loadRestockSession(
  sessionId: string,
): Promise<{ session: RestockSession; lines: RestockLine[] } | undefined> {
  try {
    return await api.fetchRestockSession(sessionId);
  } catch (err) {
    if (isNotFound(err)) return undefined;
    // A real session lives in the API, not the seed. Answering "gone" for one
    // the seed has never seen would make resume forget a session that exists,
    // so the seed only answers for its own.
    const session = seed.getRestockSession(sessionId);
    if (!session) throw err;
    noteFallback("loadRestockSession", err);
    return { session, lines: seed.getRestockLines(sessionId) };
  }
}

export async function saveRestockLine(
  sessionId: string,
  itemId: string,
  body: RestockLineBody,
): Promise<RestockLine | undefined> {
  return writeWithFallback(
    "saveRestockLine",
    () => api.putRestockLine(sessionId, itemId, body),
    () => seed.upsertRestockLine(sessionId, itemId, body),
  );
}

export async function applyRestockSession(
  sessionId: string,
  notes: string | null,
): Promise<
  | {
      session: RestockSession;
      lines: RestockLine[];
      items: InventoryItem[];
      activity: ActivityEvent;
    }
  | undefined
> {
  return writeWithFallback(
    "applyRestockSession",
    () => api.postCompleteRestock(sessionId, notes),
    () => seed.completeRestockSession(sessionId, notes),
  );
}

// ---------------------------------------------------------------------------
// Promotions
// ---------------------------------------------------------------------------

export function loadPromotions(storeId: string): Promise<Promotion[]> {
  return readWithFallback(
    "loadPromotions",
    () => api.fetchPromotions(storeId),
    () => seedForStore(storeId, () => seed.listPromotions(storeId), "promotions"),
  );
}

export async function createPromotion(
  storeId: string,
  body: api.PromotionBody,
): Promise<Promotion | undefined> {
  return writeWithFallback(
    "createPromotion",
    () => api.postPromotion(storeId, body),
    () => seed.insertPromotion(storeId, body),
  );
}

export async function stopPromotion(
  promotionId: string,
): Promise<Promotion | undefined> {
  return writeWithFallback(
    "stopPromotion",
    () => api.patchEndPromotion(promotionId),
    () => seed.endPromotion(promotionId),
  );
}

export async function loadPromotionPerformance(promotionId: string) {
  try {
    return await api.fetchPromotionPerformance(promotionId);
  } catch (err) {
    if (isNotFound(err)) return undefined;
    const performance = seed.getPromotionPerformance(promotionId);
    if (!performance) throw err;
    noteFallback("loadPromotionPerformance", err);
    return performance;
  }
}
