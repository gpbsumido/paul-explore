import {
  format,
  startOfWeek,
  setHours,
  setMinutes,
  setSeconds,
  setMilliseconds,
  isSameDay,
  getHours,
  getMinutes,
  parseISO,
  differenceInCalendarDays,
} from "date-fns";
import type {
  CalendarView,
  CalendarEvent,
  EventCard,
  EventLayout,
  Countdown,
  CountdownPage,
} from "@/types/calendar";
import { ACCENT_BAND } from "@/lib/accentBand";
import { responseError } from "@/lib/responseError";
import {
  eventResponseSchema,
  cardResponseSchema,
  countdownPageResponseSchema,
  countdownResponseSchema,
} from "@/lib/schemas";

export const DAY_LABELS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
] as const;

export const HOURS = Array.from({ length: 24 }, (_, i) => i);

export const VIEWS: CalendarView[] = ["day", "week", "month", "year"];

export const VIEW_LABELS: Record<CalendarView, string> = {
  day: "Day",
  week: "Week",
  month: "Month",
  year: "Year",
};

// reset date to time zeroes
export function slotDate(base: Date, hour: number): Date {
  return setMilliseconds(setSeconds(setMinutes(setHours(base, hour), 0), 0), 0);
}

export function formatHour(hour: number): string {
  return format(new Date(2000, 0, 1, hour), "h aaa");
}

/**
 * The colours offered when picking an event, calendar or countdown.
 *
 * This is a palette of options and a default, not a lookup table. The modals
 * put the chosen hex straight onto the event and every render site reads that
 * stored value back, so retuning this list changes new picks and the default
 * and leaves everything already saved exactly as it was.
 *
 * Same eight hues as before, moved into the shared accent band.
 */
export const EVENT_COLORS = [
  ACCENT_BAND.blue,
  ACCENT_BAND.sea,
  ACCENT_BAND.gold,
  ACCENT_BAND.red,
  ACCENT_BAND.violet,
  ACCENT_BAND.magenta,
  ACCENT_BAND.verdigris,
  ACCENT_BAND.ember,
] as const;

/**
 * Events that cover a given day — includes multi-day events that started
 * before this day and haven't ended yet, not just ones starting on it.
 */
export function eventsForDay(
  events: CalendarEvent[],
  day: Date,
): CalendarEvent[] {
  return events.filter((e) => {
    const s = differenceInCalendarDays(parseISO(e.startDate), day);
    const en = differenceInCalendarDays(parseISO(e.endDate), day);
    return s <= 0 && en >= 0;
  });
}

/**
 * All-day events that cover a given day — includes multi-day all-day events
 * that started before this day and are still running.
 */
export function allDayEventsForDay(
  events: CalendarEvent[],
  day: Date,
): CalendarEvent[] {
  return events.filter((e) => {
    if (!e.allDay) return false;
    const s = differenceInCalendarDays(parseISO(e.startDate), day);
    const en = differenceInCalendarDays(parseISO(e.endDate), day);
    return s <= 0 && en >= 0;
  });
}

/**
 * Events that should appear in the "all day" row for a given day:
 * allDay events + timed events that span multiple calendar days.
 * allDay events come first, same ordering Google Calendar uses.
 */
export function spanningEventsForDay(
  events: CalendarEvent[],
  day: Date,
): CalendarEvent[] {
  const covering = events.filter((e) => {
    const s = differenceInCalendarDays(parseISO(e.startDate), day);
    const en = differenceInCalendarDays(parseISO(e.endDate), day);
    if (s > 0 || en < 0) return false;
    if (e.allDay) return true;
    // multi-day timed events go up here, not in the scrollable time grid
    return (
      differenceInCalendarDays(parseISO(e.endDate), parseISO(e.startDate)) >= 1
    );
  });
  return [
    ...covering.filter((e) => e.allDay),
    ...covering.filter((e) => !e.allDay),
  ];
}

/**
 * Timed events that both start and end on the same calendar day.
 * These are the ones that get absolute-positioned blocks in the time grid.
 */
export function singleDayTimedEventsForDay(
  events: CalendarEvent[],
  day: Date,
): CalendarEvent[] {
  return events.filter((ev) => {
    if (ev.allDay) return false;
    const start = parseISO(ev.startDate);
    const end = parseISO(ev.endDate);
    if (!isSameDay(start, day)) return false;
    return differenceInCalendarDays(end, start) === 0;
  });
}

/**
 * Assigns non-overlapping column positions to timed events so they appear
 * side by side instead of stacked on top of each other — same layout
 * strategy Google Calendar uses.
 *
 * Algorithm: sort by start time, greedily place each event into the first
 * column whose last occupant has already ended. Events chained together by
 * overlaps form a group, and every event in a group shares the same column
 * count (the group's widest column + 1). Sharing it is what keeps boxes apart:
 * two overlapping events that divided the width by different counts could
 * land on the same stretch of screen.
 *
 * Expects single-day events — call singleDayTimedEventsForDay first.
 */
export function layoutDayEvents(
  events: CalendarEvent[],
  rowHeight: number,
): EventLayout[] {
  if (!events.length) return [];

  // Sort by start time; longer events win ties so they claim column space first
  const sorted = [...events].sort((a, b) => {
    const startDiff =
      parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime();
    if (startDiff !== 0) return startDiff;
    return parseISO(b.endDate).getTime() - parseISO(a.endDate).getTime();
  });

  // colEnds[c] = end timestamp of the last event assigned to column c
  const colEnds: number[] = [];
  // groupOf[i] = which run of chained overlaps event i belongs to
  const groupOf: number[] = [];
  const groupWidth: number[] = [];
  let groupEnd = -Infinity;
  const eventCols = sorted.map((ev) => {
    const startMs = parseISO(ev.startDate).getTime();
    const endMs = parseISO(ev.endDate).getTime();

    // Nothing still running: this event starts a new group, and the columns
    // are all free again.
    if (startMs >= groupEnd) {
      groupWidth.push(0);
      colEnds.length = 0;
      groupEnd = endMs;
    } else {
      groupEnd = Math.max(groupEnd, endMs);
    }
    const group = groupWidth.length - 1;
    groupOf.push(group);

    let col = colEnds.findIndex((colEnd) => colEnd <= startMs);
    if (col === -1) {
      colEnds.push(endMs);
      col = colEnds.length - 1;
    } else {
      colEnds[col] = endMs;
    }
    groupWidth[group] = Math.max(groupWidth[group], col + 1);
    return col;
  });

  return sorted.map((ev, i) => {
    const start = parseISO(ev.startDate);
    const end = parseISO(ev.endDate);
    const startFrac = getHours(start) + getMinutes(start) / 60;
    const endFrac = getHours(end) + getMinutes(end) / 60;
    const topPx = startFrac * rowHeight;
    const heightPx = Math.max((endFrac - startFrac) * rowHeight, 20);

    return {
      ev,
      topPx,
      heightPx,
      column: eventCols[i],
      totalColumns: groupWidth[groupOf[i]],
    };
  });
}

// format value as local datetime
export function toInputValue(iso: string): string {
  return format(parseISO(iso), "yyyy-MM-dd'T'HH:mm");
}

export function formatHeading(date: Date, view: CalendarView): string {
  switch (view) {
    case "day":
      return format(date, "EEEE, MMMM d, yyyy");
    case "week":
      return format(startOfWeek(date), "'Week of' MMM d, yyyy");
    case "month":
      return format(date, "MMMM yyyy");
    case "year":
      return format(date, "yyyy");
  }
}

// create new event, id from backend
export async function createEvent(
  event: Omit<CalendarEvent, "id">,
): Promise<CalendarEvent> {
  const res = await fetch("/api/calendar/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  if (!res.ok) throw await responseError(res, "Failed to create event");
  const data = eventResponseSchema.parse(await res.json());
  return data.event;
}

// update exisitng event
export async function updateEvent(
  id: string,
  fields: Partial<Omit<CalendarEvent, "id">>,
): Promise<CalendarEvent> {
  const res = await fetch(`/api/calendar/events/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw await responseError(res, "Failed to update event");
  const data = eventResponseSchema.parse(await res.json());
  return data.event;
}

// delete event
export async function deleteEvent(id: string): Promise<void> {
  const res = await fetch(`/api/calendar/events/${id}`, { method: "DELETE" });
  if (!res.ok) throw await responseError(res, "Failed to delete event");
}

// attach card to event
export async function addCardToEvent(
  eventId: string,
  card: {
    cardId: string;
    cardName: string;
    cardSetId?: string;
    cardSetName?: string;
    cardImageUrl?: string;
    quantity?: number;
    notes?: string;
  },
): Promise<EventCard> {
  const res = await fetch(`/api/calendar/events/${eventId}/cards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(card),
  });
  if (!res.ok) throw await responseError(res, "Failed to add card to event");
  const data = cardResponseSchema.parse(await res.json());
  return data.card;
}

// update card info
export async function updateEventCard(
  eventId: string,
  entryId: string,
  fields: { quantity?: number; notes?: string },
): Promise<EventCard> {
  const res = await fetch(`/api/calendar/events/${eventId}/cards/${entryId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw await responseError(res, "Failed to update card");
  const data = cardResponseSchema.parse(await res.json());
  return data.card;
}

// remove card from event
export async function removeCardFromEvent(
  eventId: string,
  entryId: string,
): Promise<void> {
  const res = await fetch(`/api/calendar/events/${eventId}/cards/${entryId}`, {
    method: "DELETE",
  });
  if (!res.ok) throw await responseError(res, "Failed to remove card from event");
}

// ---------------------------------------------------------------------------
// Countdown helpers
// ---------------------------------------------------------------------------

/**
 * Fetches one page of countdowns for the current user, sorted by target date
 * ascending. Pass the nextCursor from the previous page to get the next one.
 * Hits the Next.js BFF route, which attaches the auth token server-side.
 */
export async function fetchCountdowns(cursor?: string): Promise<CountdownPage> {
  const url = cursor
    ? `/api/calendar/countdowns?cursor=${encodeURIComponent(cursor)}`
    : `/api/calendar/countdowns`;
  const res = await fetch(url);
  if (!res.ok) throw await responseError(res, "Failed to fetch countdowns");
  return countdownPageResponseSchema.parse(await res.json());
}

/**
 * Creates a new countdown. The id and createdAt come back from the server,
 * so you only pass the fields the user actually fills in.
 */
export async function createCountdown(
  data: Omit<Countdown, "id" | "createdAt">,
): Promise<Countdown> {
  const res = await fetch("/api/calendar/countdowns", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw await responseError(res, "Failed to create countdown");
  const result = countdownResponseSchema.parse(await res.json());
  return result.countdown;
}

/**
 * Partially updates a countdown. Pass only the fields you want to change,
 * everything else stays as-is on the backend.
 */
export async function updateCountdown(
  id: string,
  fields: Partial<Omit<Countdown, "id" | "createdAt">>,
): Promise<Countdown> {
  const res = await fetch(`/api/calendar/countdowns/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw await responseError(res, "Failed to update countdown");
  const data = countdownResponseSchema.parse(await res.json());
  return data.countdown;
}

/**
 * Deletes a countdown by id. The backend returns 204 so there's nothing to parse.
 */
export async function deleteCountdown(id: string): Promise<void> {
  const res = await fetch(`/api/calendar/countdowns/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw await responseError(res, "Failed to delete countdown");
}
