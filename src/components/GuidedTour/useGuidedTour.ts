"use client";

import { useState } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { usePersistentState } from "@/hooks/usePersistentState";


/**
 * Owns whether a guided tour is showing. It auto-opens once per visitor — the
 * first time they land, before the persisted flag is set — and the returned
 * `start` reopens it any time.
 *
 * The auto-open waits for hydration. The server can't know this is a first
 * visit, so it renders the tour closed; deciding "open" in the initial state
 * (the old `typeof window !== "undefined" && !seen`) made a new visitor's first
 * client render disagree with that HTML, a hydration error on every page with
 * a tour. Until someone clicks, the open state is derived rather than stored,
 * which also keeps it out of an effect.
 */
export function useGuidedTour(storageKey: string, { autoOpen = true }: { autoOpen?: boolean } = {}) {
  const [seen, setSeen] = usePersistentState(storageKey, false);
  const hydrated = useHydrated();
  // null until the visitor starts or closes it; after that, their choice wins
  const [choice, setChoice] = useState<boolean | null>(null);
  // `autoOpen` lets a page hold the first-visit open back until something
  // that has to come first is done, like a question the page asks up front.
  const open = choice ?? (hydrated && !seen && autoOpen);

  const start = () => setChoice(true);
  const close = () => {
    setChoice(false);
    setSeen(true);
  };

  return { open, start, close };
}
