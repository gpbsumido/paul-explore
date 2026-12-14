"use client";

import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/**
 * False while the server renders and while the browser hydrates that HTML,
 * true on every render after. React hands useSyncExternalStore the server
 * snapshot during hydration, so both sides agree, then re-renders with the
 * client snapshot straight away. Unlike useState plus an effect, this sets no
 * state during the first commit.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
}
