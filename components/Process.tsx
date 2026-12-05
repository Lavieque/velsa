"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * The six steps, run as a track the reader scrolls through.
 *
 * The order is the whole point — each step consumes what the one before it
 * produced — and a grid of six boxes says nothing about order. So the
 * section is pinned and the steps travel sideways as the page comes down:
 * the reader moves through the process in the direction the process runs,
 * and the rule under the steps fills behind them as they pass, which is the
 * work being done.
 *
 * Nothing is hidden by the motion. The steps are ordinary markup in an
 * ordered list, all of them present and reachable; what the scroll changes
 * is which one is in front of the reader.
 *
 * With reduced motion asked for, none of that happens: the section is a
 * normal height, nothing is pinned, and the track is a rail the reader can
 * swipe or tab through at their own pace.
 */

/** Screen heights of scroll given to the track. */
const SCROLL_PER_STEP = 28;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Process({
  label,
  headline,
  steps,
}: {
  label: string;
  headline: string;
  steps: { number: string; title: string; description: string }[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  const reduced = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    // The server cannot know, and motion is the common case.
    () => false,
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reduced) return;

    let frame = 0;
    let travel = 0;

    function measure() {
      // How far the track has to move for its last card to reach the right
      // edge of the viewport. Measured, not assumed: the cards are text and
      // the two languages do not set to the same width.
      travel = Math.max(0, track!.scrollWidth - track!.clientWidth);
    }

    const resize = new ResizeObserver(() => {
      measure();
      run();
    });
    resize.observe(track);

    function run() {
      frame = 0;
      const rect = section!.getBoundingClientRect();
      const span = Math.max(1, rect.height - (window.innerHeight || rect.height));
      const progress = clamp(-rect.top / span, 0, 1);

      track!.style.transform = `translate3d(${(-progress * travel).toFixed(2)}px, 0, 0)`;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      // A step is live once the rule has reached it.
      const reached = progress * steps.length;
      for (let i = 0; i < stepRefs.current.length; i++) {
        const node = stepRefs.current[i];
        if (!node) continue;
        const on = reached >= i;
        node.dataset.on = on ? "true" : "false";
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(run);
    }

    measure();
    frame = requestAnimationFrame(run);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, steps.length]);

  return (
    <section
      ref={sectionRef}
      className={`border-t border-line ${reduced ? "" : "h-[var(--track-height)]"}`}
      style={
        {
          "--track-height": `${steps.length * SCROLL_PER_STEP + 100}vh`,
        } as React.CSSProperties
      }
    >
      <div
        className={`flex flex-col justify-center overflow-hidden ${
          reduced ? "py-24 sm:py-32" : "sticky top-0 h-screen"
        }`}
      >
        <div className="shell">
          <h2 className="label label-mark text-parchment-dim">{label}</h2>
          <p className="mt-6 max-w-[16ch] text-balance font-display text-[clamp(2rem,5.5vw,4.25rem)] leading-[1.02] tracking-[-0.04em] text-parchment">
            {headline}
          </p>
        </div>

        {/* The rule the steps are strung on, and the amber that fills it. */}
        <div className="relative mt-14 h-px w-full bg-line">
          <span
            ref={fillRef}
            aria-hidden
            className="absolute inset-0 origin-left bg-amber"
            style={{ transform: reduced ? "scaleX(1)" : "scaleX(0)" }}
          />
        </div>

        <ol
          ref={trackRef}
          className={`mt-0 flex ${
            reduced ? "rail gap-8 px-6 pt-10 sm:px-8" : "gap-10 px-[max(1.5rem,calc((100vw-80rem)/2))] pt-10 [will-change:transform]"
          }`}
        >
          {steps.map((step, index) => (
            <li
              key={step.number}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              data-on={reduced ? "true" : "false"}
              className="group w-[17rem] shrink-0 sm:w-[21rem]"
            >
              {/* The marker on the rule, directly above the step. */}
              <span
                aria-hidden
                className="-mt-[2.6rem] block h-3 w-3 rounded-full border border-line bg-ink transition-colors duration-500 group-data-[on=true]:border-amber group-data-[on=true]:bg-amber"
              />

              <span className="label mt-7 block text-parchment-dim transition-colors duration-500 group-data-[on=true]:text-amber">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-2xl leading-tight tracking-[-0.02em] text-parchment-dim/40 transition-colors duration-500 group-data-[on=true]:text-parchment sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-pretty text-sm leading-relaxed text-parchment-dim/50 transition-colors duration-500 group-data-[on=true]:text-parchment-dim">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
