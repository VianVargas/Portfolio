"use client";

import { RotateCcw } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** False on the server, so the page arrives showing finished drawings. */
function useCanAnimate() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

/** True once enough of the drawing is on screen. One that is too tall for that
 *  counts when it fills most of the screen instead. */
function isInView({
  intersectionRatio,
  intersectionRect,
  rootBounds,
}: IntersectionObserverEntry) {
  const fillsScreen =
    rootBounds !== null && intersectionRect.height >= rootBounds.height * 0.6;
  return intersectionRatio >= 0.45 || fillsScreen;
}

interface Props {
  title: string;
  className?: string;
  children: ReactNode;
}

/** Holds a drawing on its first frame, plays it once when it scrolls into view,
 *  and replays it on request. */
export default function ScenePlayer({ title, className, children }: Props) {
  const canAnimate = useCanAnimate();
  const [hasStarted, setHasStarted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !canAnimate || hasStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(isInView)) setHasStarted(true);
      },
      { threshold: [0.1, 0.2, 0.3, 0.45] },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [canAnimate, hasStarted]);

  const replay = () => {
    if (!canAnimate || !hasStarted) return;
    const animations = rootRef.current?.getAnimations({ subtree: true }) ?? [];
    for (const animation of animations) {
      // Leaves the button's own fade alone.
      if (!(animation instanceof CSSAnimation)) continue;
      animation.currentTime = 0;
      animation.play();
    }
  };

  return (
    <div
      ref={rootRef}
      onClick={replay}
      className={cn(
        "group relative",
        canAnimate && "scene-animated cursor-pointer",
        canAnimate && !hasStarted && "scene-held",
        className,
      )}
    >
      {children}
      {/* The click reaches the wrapper, so the button needs no handler. */}
      {canAnimate && (
        <button
          type="button"
          aria-label={`Play again: ${title}`}
          className={cn(
            "absolute right-3 bottom-3 grid size-11 cursor-pointer place-items-center bg-ink text-paper opacity-0 transition-opacity duration-300 focus-visible:opacity-100",
            hasStarted && "group-hover:opacity-100",
          )}
        >
          <RotateCcw aria-hidden="true" size={20} />
        </button>
      )}
    </div>
  );
}
