"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createEvent, updateEvent, deleteEvent } from "@/lib/calendar";
import type { CalendarEvent } from "@/types/calendar";
import { queryKeys } from "@/lib/queryKeys";
import { eventsResponseSchema } from "@/lib/schemas";
import { queryErrorMessage } from "./queryErrorMessage";

// Prefix used to cancel and invalidate all calendar event queries at once.
// A create, update, or delete can affect any cached range (multi-day events
// near month boundaries) so we broadcast the invalidation rather than
// targeting only the currently visible window.
const EVENTS_PREFIX = ["calendar", "events"] as const;

interface Options {
  start: string;
  end: string;
  /** When set, the events fetch is filtered to this calendar. null or
   *  undefined means "all calendars". */
  calendarId?: string | null;
  /** SSR seed data from the server component. When provided, the initial
   *  client-side fetch is skipped for that range. */
  initialEvents?: CalendarEvent[];
}

export interface UseCalendarEventsReturn {
  events: CalendarEvent[];
  loading: boolean;
  error: string | null;
  createEvent: (event: Omit<CalendarEvent, "id">) => Promise<CalendarEvent>;
  isCreating: boolean;
  updateEvent: (
    id: string,
    fields: Partial<Omit<CalendarEvent, "id">>,
  ) => Promise<CalendarEvent>;
  isUpdating: boolean;
  deleteEvent: (id: string) => Promise<void>;
  isDeleting: boolean;
}

/**
 * Events from one calendar view that can stand in for another while it loads:
 * all of them for the same calendar, the chosen calendar's own when narrowing
 * from all calendars, and none otherwise.
 */
function carryOver(
  events: CalendarEvent[] | undefined,
  from: string | undefined,
  to: string | null | undefined,
): CalendarEvent[] | undefined {
  if (!events) return undefined;
  const target = to ?? undefined;
  if (from === target) return events;
  if (from === undefined) return events.filter((e) => e.calendarId === target);
  return undefined;
}

/**
 * Manages calendar events for a given date window.
 *
 * The read side uses useQuery so navigating between months automatically
 * triggers a fresh fetch and results are cached per range. staleTime is 0
 * because calendar events can change at any time (another tab, another device)
 * and we want every mount to verify the data is still current rather than
 * silently serving a cached copy. The trade-off is slightly more network
 * traffic, but for a personal calendar that's the right call -- correctness
 * beats bandwidth savings here.
 *
 * initialEvents feeds placeholderData so SSR-seeded events show up immediately
 * with no loading state on first paint. After that, a new window shows the
 * previous window's events while it loads, as long as they belong to the
 * calendar being shown (see carryOver). Because staleTime is 0 the query is
 * always considered stale, so TanStack Query queues a background refetch on
 * mount regardless of whether placeholder data was supplied.
 *
 * All three mutations use the optimistic update pattern:
 *   onMutate  -- cancel in-flight fetches, snapshot the cache, apply the
 *                change immediately so the grid reacts without waiting for
 *                the server response
 *   onError   -- restore the snapshot so nothing is left in a broken state
 *                if the write fails
 *   onSettled -- invalidate all calendar event queries via EVENTS_PREFIX
 *                so any cached range syncs with the server after the write
 */
export function useCalendarEvents({
  start,
  end,
  calendarId,
  initialEvents,
}: Options): UseCalendarEventsReturn {
  const queryClient = useQueryClient();

  // Cache key for the current window. start/end/calendarId are render-stable,
  // so we spell it out once and reuse it in the read and every mutation.
  const eventsKey = queryKeys.calendar.events({
    start,
    end,
    calendarId: calendarId ?? undefined,
  });

  // ---- Read ---------------------------------------------------------------

  const {
    data,
    isLoading,
    isError,
    error: queryError,
  } = useQuery({
    queryKey: eventsKey,
    queryFn: async ({ signal }): Promise<CalendarEvent[]> => {
      const params = new URLSearchParams({ start, end });
      if (calendarId) params.set("calendarId", calendarId);
      const res = await fetch(`/api/calendar/events?${params}`, { signal });
      if (!res.ok) throw new Error("Failed to fetch events");
      const json = eventsResponseSchema.parse(await res.json());
      return json.events;
    },
    staleTime: 0,
    // A static placeholder is reused for every new key, so each scroll that
    // widened the window used to swap the grid back to the server's month (or
    // to nothing without a seed) until the fetch landed. Keep what we last had
    // instead, and only fall back to the seed before anything has loaded.
    // What we had only carries over for the same calendar, or narrowed from
    // the all-calendars view (which the seed is): another calendar's events
    // never show under this one.
    placeholderData: (previousData, previousQuery) =>
      previousData === undefined
        ? carryOver(initialEvents, undefined, calendarId)
        : carryOver(previousData, previousQuery?.queryKey[2].calendarId, calendarId),
  });

  /** Flat list of events for the current date window. */
  const events = data ?? [];

  /** True only during the initial fetch (no cached data yet). */
  const loading = isLoading;

  /** Human-readable error message, or null when the last fetch succeeded. */
  const error = queryErrorMessage(
    isError,
    queryError,
    "Couldn't load events. Check your connection and try again.",
  );

  // ---- Mutations ----------------------------------------------------------

  /**
   * Optimistically push a temp event with a client-assigned id. The server
   * id replaces it once onSettled invalidation re-fetches.
   */
  const createMutation = useMutation({
    mutationFn: (event: Omit<CalendarEvent, "id">) => createEvent(event),
    onMutate: async (event) => {
      await queryClient.cancelQueries({ queryKey: EVENTS_PREFIX });
      const snapshot = queryClient.getQueryData<CalendarEvent[]>(
        eventsKey,
      );
      const tempEvent: CalendarEvent = { ...event, id: crypto.randomUUID() };
      queryClient.setQueryData(
        eventsKey,
        (prev: CalendarEvent[] | undefined) => [...(prev ?? initialEvents ?? []), tempEvent],
      );
      return { snapshot };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(
        eventsKey,
        context?.snapshot,
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_PREFIX });
    },
  });

  /** Optimistically update the matching event in place. */
  const updateMutation = useMutation({
    mutationFn: ({
      id,
      fields,
    }: {
      id: string;
      fields: Partial<Omit<CalendarEvent, "id">>;
    }) => updateEvent(id, fields),
    onMutate: async ({ id, fields }) => {
      await queryClient.cancelQueries({ queryKey: EVENTS_PREFIX });
      const snapshot = queryClient.getQueryData<CalendarEvent[]>(
        eventsKey,
      );
      queryClient.setQueryData(
        eventsKey,
        (prev: CalendarEvent[] | undefined) =>
          (prev ?? initialEvents ?? []).map((e) => (e.id === id ? { ...e, ...fields } : e)),
      );
      return { snapshot };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(
        eventsKey,
        context?.snapshot,
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_PREFIX });
    },
  });

  /** Optimistically filter out the deleted event, restore the snapshot on error. */
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteEvent(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: EVENTS_PREFIX });
      const snapshot = queryClient.getQueryData<CalendarEvent[]>(
        eventsKey,
      );
      queryClient.setQueryData(
        eventsKey,
        (prev: CalendarEvent[] | undefined) =>
          (prev ?? initialEvents ?? []).filter((e) => e.id !== id),
      );
      return { snapshot };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(
        eventsKey,
        context?.snapshot,
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_PREFIX });
    },
  });

  return {
    events,
    loading,
    error,
    createEvent: (event) => createMutation.mutateAsync(event),
    isCreating: createMutation.isPending,
    updateEvent: (id, fields) => updateMutation.mutateAsync({ id, fields }),
    isUpdating: updateMutation.isPending,
    deleteEvent: (id) => deleteMutation.mutateAsync(id),
    isDeleting: deleteMutation.isPending,
  };
}
