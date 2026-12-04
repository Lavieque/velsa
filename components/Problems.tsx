"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The starting point: what people actually say, and what it turns out to be.
 *
 * This was two sections. One pinned a claim — technology with a purpose, I
 * do not start with the technology, I start with the problem — and the one
 * under it listed the problems, under the same mark, so the reader met the
 * same heading twice and read the second as a repeat of the first.
 *
 * Now it is one band, pinned, and the claim stays on the left while the
 * evidence for it plays on the right. Each complaint is a sentence someone
 * has actually said; it rises, is answered in amber, and gives way to the
 * next as the reader comes down the page. The claim is never off the screen
 * while its evidence is being made, which is the whole argument of the
 * section.
 *
 * The scroll is not hijacked: the page scrolls normally throughout and
 * flicking past the band costs one gesture. With reduced motion asked for,
 * the swap is a plain change of opacity — the band still works, it simply
 * does not travel.
 */

/** Screen heights of scroll given to each pair. */
const SCROLL_PER_ITEM = 32;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function Problems({
  label,
  claim,
  lead,
  items,
}: {
  label: string;
  /** The brand line: the thing being claimed. */
  claim: string;
  /** The reason, under it. */
  lead: string;
  items: { problem: string; solution: string }[];
}) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const count = items.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || count === 0) return;

    let frame = 0;

    function update() {
      frame = 0;
      const rect = section!.getBoundingClientRect();
      const span = Math.max(1, rect.height - (window.innerHeight || rect.height));
      const progress = clamp(-rect.top / span, 0, 1);
      const next = clamp(Math.floor(progress * count), 0, count - 1);
      setActive((previous) => (previous === next ? previous : next));
    }

    function onScroll() {
      // One measurement per frame: this reads layout, and reading it on
      // every scroll event would read it dozens of times a frame.
      if (!frame) frame = requestAnimationFrame(update);
    }

    // Deferred to a frame of its own so mounting does not set state while
    // it is still mounting.
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  return (
    <section
      ref={sectionRef}
      className="h-[var(--band-height)] border-b border-line bg-ink-soft/40"
      style={
        { "--band-height": `${count * SCROLL_PER_ITEM + 100}vh` } as React.CSSProperties
      }
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="shell grid w-full items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]">
          {/* ---------------------------------------------------------- */}
          {/* The claim, which does not move                              */}
          {/* ---------------------------------------------------------- */}
          <div>
            <h2 className="label label-mark text-parchment-dim">{label}</h2>

            <p className="mt-8 max-w-[13ch] text-balance font-display text-[clamp(2.25rem,6.5vw,5rem)] leading-[1.0] tracking-[-0.04em] text-parchment">
              {claim}
            </p>

            {/* The second line answers the first. Smaller and in amber, so
                the two read as claim and reason rather than as two
                competing headlines. */}
            <p className="mt-8 max-w-[28ch] text-balance font-display text-[clamp(1.125rem,2.2vw,1.75rem)] leading-[1.28] tracking-[-0.02em] text-amber-soft">
              {lead}
            </p>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* The evidence, which plays                                   */}
          {/* ---------------------------------------------------------- */}
          <div className="flex items-start gap-6 sm:gap-10">
            {/* The ticks: how much of the argument is left. */}
            <ol aria-hidden className="flex shrink-0 flex-col gap-2 pt-2">
              {items.map((item, index) => (
                <li
                  key={item.problem}
                  className={`h-px w-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-12 ${
                    index === active
                      ? "bg-amber"
                      : index < active
                        ? "bg-parchment-dim/50"
                        : "bg-line"
                  }`}
                />
              ))}
            </ol>

            {/*
              The deck. Every pair is in the markup and only one is in
              front: the others are a frame away, above or below, at zero
              opacity. Nothing is added or removed as the reader scrolls,
              so the swap is two composited properties and no layout.
            */}
            <dl className="relative min-h-[16rem] flex-1 sm:min-h-[18rem]">
              {items.map((item, index) => {
                const on = index === active;
                const past = index < active;

                return (
                  <div
                    key={item.problem}
                    aria-hidden={!on}
                    className={`absolute inset-x-0 top-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      on
                        ? "translate-y-0 opacity-100"
                        : past
                          ? "-translate-y-8 opacity-0"
                          : "translate-y-8 opacity-0"
                    }`}
                  >
                    <dt className="max-w-[24ch] text-balance font-display text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.14] tracking-[-0.03em] text-parchment">
                      &ldquo;{item.problem}&rdquo;
                    </dt>

                    {/* The rule draws itself under the complaint before the
                        answer arrives: the pause between hearing it and
                        naming it. */}
                    <span
                      aria-hidden
                      className={`mt-8 block h-px origin-left bg-amber transition-transform delay-150 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        on ? "scale-x-100" : "scale-x-0"
                      }`}
                    />

                    <dd className="label mt-5 text-amber">{item.solution}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
