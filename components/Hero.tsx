import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { SplitWords } from "./SplitWords";
import { VoxelField } from "./VoxelField";

/**
 * The first screen plays on a clock: it is already inside the viewport when
 * the page loads, so a scroll-driven entrance would be over before the first
 * paint. The indices below are one sequence, which is why the headline words
 * and the elements around them read as a single movement rather than four.
 *
 * The layout is a headline on the left and a reading column on the right,
 * with the terrain running under both. Putting the subhead in its own column
 * instead of under the headline is what lets the display type run to the
 * width it wants — the two are not competing for the same measure.
 */
export function Hero({
  availability,
  headline,
  subhead,
  ctaPrimary,
  ctaSecondary,
  eyebrow,
  scrollCue,
}: {
  availability: string;
  headline: string;
  subhead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  eyebrow: string;
  scrollCue: string;
}) {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-40 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <VoxelField className="absolute inset-0 h-full w-full" />

        {/* The field takes itself down to the page colour at the top and
            the bottom inside the shader, so there is no gradient over it
            here — a second one would leave a band of terrain an inch tall.
            These are only the warm lights the rest of the site casts. */}
        <div className="mesh-a absolute -left-40 -top-32 h-[32rem] w-[32rem] rounded-full bg-amber/15 blur-[140px]" />
        <div className="mesh-b absolute -right-32 top-16 h-[28rem] w-[28rem] rounded-full bg-amber-soft/10 blur-[150px]" />
      </div>

      <div className="shell">
        <Reveal
          as="p"
          reveal="load"
          className="label flex items-center gap-3 text-parchment-dim"
        >
          <span aria-hidden className="h-px w-8 bg-amber" />
          {eyebrow}
        </Reveal>

        <div className="mt-8 grid items-end gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <h1 className="max-w-[16ch] text-balance font-display text-[2.75rem] leading-[0.98] tracking-[-0.045em] text-parchment sm:text-6xl md:text-7xl lg:text-[5.75rem]">
            <SplitWords text={headline} startIndex={1} />
          </h1>

          <div className="lg:pb-3">
            <Reveal
              as="p"
              reveal="load"
              style={{ "--reveal-index": 4 } as CSSProperties}
              className="max-w-[46ch] text-pretty leading-relaxed text-parchment-dim"
            >
              {subhead}
            </Reveal>

            <Reveal
              as="p"
              reveal="load"
              style={{ "--reveal-index": 5 } as CSSProperties}
              className="label mt-7 flex items-center gap-2.5 text-parchment-dim"
            >
              <span aria-hidden className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
              </span>
              {availability}
            </Reveal>
          </div>
        </div>

        <Reveal
          as="div"
          reveal="load"
          style={{ "--reveal-index": 6 } as CSSProperties}
          className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <Magnetic>
              <Link
                href="/contact"
                className="btn-glow group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
              >
                {ctaPrimary}
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Magnetic>

            <Link href="/projects" className="underline-draw text-sm text-parchment">
              {ctaSecondary}
            </Link>
          </div>

          {/* Points at the next screen. Hidden from assistive technology:
              "scroll" is advice about a pointing device, not content. */}
          <span aria-hidden className="label hidden items-center gap-3 text-parchment-dim sm:flex">
            {scrollCue}
            <span className="relative block h-8 w-px overflow-hidden bg-line">
              <span className="cue-line absolute inset-0 block bg-amber" />
            </span>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
