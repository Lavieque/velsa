"use client";

import { useEffect, useState } from "react";

/**
 * Types one phrase out, holds it, deletes it and moves to the next.
 *
 * It sits in the header next to the wordmark and says what the studio
 * actually does, which a five-letter brand name cannot. The phrases are the
 * service titles the site already publishes, so this makes no claim that is
 * not elsewhere on the page.
 *
 * The whole thing is `aria-hidden` and mirrored by a static string for
 * assistive technology: text that rewrites itself several times a minute is
 * unreadable to a screen reader and to anyone who needs more than a second
 * with a line. For the same reason it does not start at all when the reader
 * has asked for less motion — the first phrase is simply shown.
 */

const TYPE_MS = 55;
const DELETE_MS = 28;
const HOLD_MS = 2200;

export function RotatingTagline({
  phrases,
  className = "",
}: {
  phrases: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Starts only after mount, and only if motion is welcome. Rendering the
  // first phrase whole on the server keeps the markup stable and means a
  // failed bundle leaves a sentence rather than an empty box.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAnimate(!query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Every transition happens inside a timeout, never in the effect body: a
  // state change made while the effect runs re-renders immediately and the
  // machine advances two steps in one frame.
  useEffect(() => {
    if (!animate || phrases.length < 2) return;

    const current = phrases[index] ?? "";
    const typedOut = !deleting && length === current.length;
    const erased = deleting && length === 0;

    const timer = setTimeout(
      () => {
        if (typedOut) {
          setDeleting(true);
        } else if (erased) {
          setDeleting(false);
          setIndex((i) => (i + 1) % phrases.length);
        } else {
          setLength((n) => n + (deleting ? -1 : 1));
        }
      },
      typedOut ? HOLD_MS : deleting ? DELETE_MS : TYPE_MS,
    );

    return () => clearTimeout(timer);
  }, [animate, deleting, index, length, phrases]);

  const current = phrases[index] ?? "";
  const shown = animate ? current.slice(0, length) : current;

  return (
    <span className={className}>
      {/* The stable string. Announced once; never rewritten. */}
      <span className="sr-only">{phrases[0]}</span>

      <span aria-hidden className="flex items-center gap-2">
        <span className="text-amber">&rarr;</span>
        <span className="whitespace-nowrap">{shown}</span>
        <span className="inline-block h-3 w-[0.45em] bg-amber" />
      </span>
    </span>
  );
}
