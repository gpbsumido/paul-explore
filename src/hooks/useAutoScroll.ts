import { useState, useCallback, useEffect, useRef } from "react";

type AutoScrollResult = {
  readonly containerRef: (el: HTMLElement | null) => void;
  readonly isAtBottom: boolean;
  readonly scrollToBottom: () => void;
};

const DEFAULT_THRESHOLD = 100;

/**
 * Tracks whether a scrollable container is near the bottom, keeps it pinned
 * there as `content` changes while the reader is at the bottom, and provides a
 * function to smoothly scroll to the bottom. Attaches a passive scroll listener
 * to avoid blocking the main thread.
 *
 * `containerRef` is a callback ref: it stores the element in state when React
 * attaches it, so the listener effect depends on the actual element and runs
 * once when it mounts (and once more only if it unmounts/remounts). An earlier
 * version used a ref object with a dependency-less effect, which re-attached the
 * listener on every render.
 */
export function useAutoScroll(
  threshold = DEFAULT_THRESHOLD,
  /**
   * Anything that changes when the content grows (the list being rendered,
   * say). While the reader is at the bottom, each change scrolls the new
   * content into view; once they scroll up, it stops until they come back.
   */
  content?: unknown,
): AutoScrollResult {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  // The same element, for the one write this hook makes to it. State holds it
  // so the effects re-run when it changes; a value from state isn't written to.
  const elementRef = useRef<HTMLElement | null>(null);

  const containerRef = useCallback((el: HTMLElement | null) => {
    elementRef.current = el;
    setContainer(el);
  }, []);

  const scrollToBottom = useCallback(() => {
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [container]);

  useEffect(() => {
    if (!container) return;

    const handleScroll = () => {
      const distance =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      setIsAtBottom(distance <= threshold);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, [container, threshold]);

  // Content growing doesn't fire a scroll event, so isAtBottom still holds what
  // the reader last chose. Jump rather than glide, so each streamed token
  // doesn't start a new animation. Only a change of content moves anything:
  // attaching the container leaves the reader where they are.
  const lastContent = useRef(content);
  useEffect(() => {
    if (Object.is(lastContent.current, content)) return;
    lastContent.current = content;
    const el = elementRef.current;
    if (!el || !isAtBottom) return;
    el.scrollTop = el.scrollHeight;
  }, [content, isAtBottom]);

  return { containerRef, isAtBottom, scrollToBottom };
}
