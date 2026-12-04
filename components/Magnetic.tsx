"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Pulls its child towards the cursor while the cursor is over it.
 *
 * The transform is written straight to the node rather than held in state:
 * a pointer move fires on every frame, and a re-render per frame to move one
 * element would be the most expensive thing on the page.
 *
 * It is a wrapper, not a button, so the element inside keeps whatever it
 * already is — a link, a submit control — along with its semantics and its
 * focus ring. The wrapper is `inline-flex` for the same reason: it must not
 * change the layout of what it holds.
 *
 * Pointer-coarse devices get nothing, since there is no cursor to approach,
 * and neither does a reader who has asked for less motion.
 */
export function Magnetic({
  children,
  /** Fraction of the distance to the cursor that the element travels. */
  strength = 0.28,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  function move(event: PointerEvent<HTMLSpanElement>) {
    const node = ref.current;
    if (!node) return;
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  }

  function reset() {
    const node = ref.current;
    if (node) node.style.transform = "";
  }

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      // Released on blur too: a link reached with the keyboard after the
      // cursor left mid-gesture would otherwise stay displaced.
      onBlur={reset}
      className={`inline-flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
    >
      {children}
    </span>
  );
}
