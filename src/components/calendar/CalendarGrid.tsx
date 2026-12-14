"use client";

import { memo } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isSameDay,
  format,
  getDay,
  parseISO,
  differenceInCalendarDays,
} from "date-fns";
import { DAY_LABELS, eventsForDay } from "@/lib/calendar";
import type { CalendarEvent, Countdown } from "@/types/calendar";
import EventChip from "@/components/calendar/EventChip";
import CountdownChip from "@/components/calendar/CountdownChip";

/** Max chips shown per cell before the "+N more" overflow line. */
const VISIBLE_CHIPS = 3;

interface CalendarGridProps {
  currentDate: Date;
  events: CalendarEvent[];
  countdowns?: Countdown[];
  onDayClick: (date: Date) => void;
  onChipClick: (event: CalendarEvent) => void;
  onCountdownClick?: (countdown: Countdown) => void;
  /** Clicking the "+N more" overflow line opens that day in full (day view). */
  onShowMore: (date: Date) => void;
}

/** True for Saturday (6) and Sunday (0). */
function isWeekend(day: Date) {
  const d = getDay(day);
  return d === 0 || d === 6;
}

/**
 * Events that span multiple calendar days (allDay or timed crossing midnight).
 * These render as continuous bars in the month grid, same as Google Calendar.
 */
function isSpanning(ev: CalendarEvent): boolean {
  return (
    ev.allDay ||
    differenceInCalendarDays(parseISO(ev.endDate), parseISO(ev.startDate)) >= 1
  );
}

function CalendarGrid({
  currentDate,
  events,
  countdowns = [],
  onDayClick,
  onChipClick,
  onCountdownClick,
  onShowMore,
}: CalendarGridProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {/* Day-of-week labels */}
      <div className="grid grid-cols-7 border-b border-border bg-surface">
        {DAY_LABELS.map((label) => (
          <div
            key={label}
            className="py-2.5 text-center text-[10px] font-semibold uppercase tracking-widest text-muted"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const inMonth = isSameMonth(day, currentDate);
          const today = isToday(day);
          const weekend = isWeekend(day);
          const isLastCol = (i + 1) % 7 === 0;

          // Only compute events for in-month days — adjacent days are intentionally
          // greyed out and don't need chips cluttering the layout.
          const dayEvents = inMonth ? eventsForDay(events, day) : [];
          const spanningEvs = dayEvents.filter(isSpanning);
          const timedEvs = dayEvents.filter((ev) => !isSpanning(ev));
          // spanning bars always float above single-day chips (same as GCal)
          const allDisplay = [...spanningEvs, ...timedEvs];

          // countdowns land on a single date, so filter by exact day match
          const dayCountdowns = inMonth
            ? countdowns.filter((c) => isSameDay(parseISO(c.targetDate), day))
            : [];

          // The cell is a fixed height with overflow-hidden, so the "+N more"
          // line can't be an extra row on top of a full set of chips or it gets
          // clipped past the bottom edge. When a day overflows it takes a chip
          // slot: show one fewer chip and let the line fill the row instead.
          const totalItems = allDisplay.length + dayCountdowns.length;
          const chipBudget =
            totalItems > VISIBLE_CHIPS ? VISIBLE_CHIPS - 1 : VISIBLE_CHIPS;

          // events claim the first slots; countdowns fill whatever's left
          const eventSlots = allDisplay.slice(0, chipBudget);
          const remainingSlots = chipBudget - eventSlots.length;
          const countdownSlots = dayCountdowns.slice(0, remainingSlots);
          const overflowCount =
            totalItems - eventSlots.length - countdownSlots.length;

          return (
            // A click anywhere in the cell is a mouse shortcut. The keyboard
            // way in is the day-number button below, since the cell can't be a
            // button itself: it holds the event chips, which are buttons too.
            // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
            <div
              key={day.toISOString()}
              aria-label={`${format(day, "EEEE, MMMM d")}${today ? " (today)" : ""}`}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("button, a")) return;
                onDayClick(day);
              }}
              data-scroll-target={today || undefined}
              className={[
                "h-[128px] sm:h-[132px] p-1.5 sm:p-2 overflow-hidden text-left border-b border-r border-border cursor-pointer transition-colors",
                isLastCol ? "border-r-0" : "",
                // flag-tape stripe pinned to the top of today's cell
                today ? "border-t-2 border-t-primary-500" : "",
                // background: today > weekend > plain hover
                today
                  ? "bg-primary-500/5 dark:bg-primary-950/20 hover:bg-primary-500/[0.08] dark:hover:bg-primary-950/30"
                  : weekend
                    ? "bg-surface-raised/30 hover:bg-surface-raised/60"
                    : "hover:bg-surface-raised/40",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {/* Day number — larger today circle with a glow halo */}
              <button
                type="button"
                aria-label={`Create event on ${format(day, "EEEE, MMMM d")}`}
                onClick={() => onDayClick(day)}
                className={[
                  "inline-flex items-center justify-center h-7 w-7 text-sm rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500",
                  today
                    ? "bg-primary-600 text-white font-semibold shadow-[0_0_0_4px_rgba(21,124,107,0.12)]"
                    : inMonth
                      ? "text-foreground"
                      : "text-muted",
                ].join(" ")}
              >
                {format(day, "d")}
              </button>

              {/* Event and countdown chips — spanning event bars first, then timed events, then countdowns */}
              {inMonth &&
                (eventSlots.length > 0 || countdownSlots.length > 0) && (
                  <div className="mt-1 space-y-0.5">
                    {eventSlots.map((ev) => (
                      <EventChip
                        key={ev.id}
                        event={ev}
                        onClick={() => onChipClick(ev)}
                        // continuation bars for days after the event started
                        continuation={
                          isSpanning(ev) &&
                          !isSameDay(parseISO(ev.startDate), day)
                        }
                      />
                    ))}
                    {countdownSlots.map((c) => (
                      <CountdownChip
                        key={c.id}
                        countdown={c}
                        onClick={() => onCountdownClick?.(c)}
                      />
                    ))}
                    {overflowCount > 0 && (
                      <button
                        type="button"
                        // Stop the cell's create-event handler; open the day in
                        // full instead so every event is visible. Kept as compact
                        // as the old plain line (text-[10px], no vertical padding)
                        // so it isn't pushed past the fixed-height cell's
                        // overflow-hidden edge and clipped out of sight.
                        onClick={(e) => {
                          e.stopPropagation();
                          onShowMore(day);
                        }}
                        className="block w-full truncate px-1 text-left text-[10px] font-bold leading-tight text-primary-600 hover:underline dark:text-primary-400"
                      >
                        +{overflowCount} more
                      </button>
                    )}
                  </div>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// CalendarGrid gets re-rendered any time CalendarContent re-renders (modal open/close,
// date navigation, etc.). The grid is expensive to diff so wrapping in memo means it
// only updates when the events array or current date actually changes.
export default memo(CalendarGrid);
