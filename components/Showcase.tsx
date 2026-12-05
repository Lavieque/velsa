"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/**
 * The services as one list the reader walks and one panel that answers it.
 *
 * The band is pinned. The section is tall, the stage inside it is stuck to
 * the top of the viewport, and the scroll through that height is what moves
 * the selection from the first service to the last — so the band cannot
 * leave the screen until every service has had its turn. The reader is not
 * trapped: the page scrolls normally throughout and flicking past costs one
 * gesture.
 *
 * Only the row being read is at full strength; the rest are held back to a
 * fraction of it. That makes a column of display lines readable instead of
 * shouty, and it means the panel beside it is never ambiguous about which
 * line it belongs to.
 *
 * Hover and focus still take over, because a reader who reaches for a name
 * means that name; the next scroll hands the choice back.
 *
 * Below `lg` there is no room to pin a list and a panel side by side, so
 * the section is an ordinary one and the selection follows the scroll the
 * same way, without the pinning.
 *
 * The panels arrive as rendered nodes from the server. Only plain data and
 * elements cross into this component; the links are built here, from the
 * slugs, so the router still owns them.
 */

/** Screen heights of scroll given to each row while the band is pinned. */
const SCROLL_PER_ROW = 28;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export type ShowcaseItem = {
  id: string;
  slug: string;
  /** The ordinal, already padded. */
  index: string;
  title: string;
  /** One or two sentences. */
  note: string;
  panel: ReactNode;
};

export function Showcase({
  id,
  label,
  counter,
  items,
}: {
  /** Anchor, for the menu to land on. */
  id?: string;
  label: string;
  /** The range, e.g. `01 — 07`. */
  counter: string;
  items: ShowcaseItem[];
}) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const current = items[active];
  const count = items.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || count === 0) return;

    let frame = 0;

    function update() {
      frame = 0;
      const rect = section!.getBoundingClientRect();
      const viewport = window.innerHeight || 1;

      // While the band is pinned, how far the section has travelled is how
      // far through the list the reader is. Where it is not pinned the
      // section is about a screen tall and the same sum still walks it.
      const span = Math.max(1, rect.height - viewport);
      const progress = clamp(-rect.top / span, 0, 1);
      const next = clamp(Math.floor(progress * count), 0, count - 1);

      setActive((previous) => (previous === next ? previous : next));
    }

    function onScroll() {
      // One read per frame at most: this measures the section, and
      // measuring on every scroll event is a layout read per event.
      if (!frame) frame = requestAnimationFrame(update);
    }

    // The first pass is deferred to a frame of its own rather than run
    // here, so mounting does not set state while it is still mounting.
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
      id={id}
      ref={sectionRef}
      className="scroll-mt-[-6rem] border-t border-line lg:h-[var(--band-height)]"
      style={
        { "--band-height": `${count * SCROLL_PER_ROW + 100}vh` } as React.CSSProperties
      }
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
        <div className="shell grid w-full items-center gap-x-16 gap-y-14 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:py-0">
          {/* ---------------------------------------------------------- */}
          {/* The list                                                    */}
          {/* ---------------------------------------------------------- */}
          <div>
            {/* The mark is the band's heading. There is no second title:
                the names are the content, and a line above them saying
                "services" would only be saying it twice. */}
            <h2 className="label label-mark text-parchment-dim">{label}</h2>

            {/* The rule is the spine of the column: it holds the numbers on
                one line and gives the amber marker something to ride. */}
            <ul className="relative mt-8 border-l border-line pl-5 sm:pl-8">
              <span
                aria-hidden
                className="absolute -left-px w-px bg-amber transition-[top] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  top: `${(active / count) * 100}%`,
                  height: `${(1 / count) * 100}%`,
                }}
              />

              {items.map((item, index) => {
                const on = index === active;

                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                  >
                    <Link
                      href={{ pathname: "/services/[slug]", params: { slug: item.slug } }}
                      className="group flex items-baseline gap-3 py-1.5 sm:gap-5"
                    >
                      <span
                        className={`label shrink-0 transition-colors duration-300 ${
                          on ? "text-amber" : "text-parchment-dim/50"
                        }`}
                      >
                        {item.index}
                      </span>

                      {/* One line, never two. The type scales with the
                          viewport instead of wrapping, because a name
                          broken across two lines stops being a name and
                          becomes a paragraph. */}
                      <h3
                        className={`whitespace-nowrap font-display text-[clamp(1.25rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.035em] transition-colors duration-300 ${
                          on ? "text-parchment" : "text-parchment-dim/35"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.5}
                        className={`hidden h-6 w-6 shrink-0 self-center transition-all duration-300 sm:block ${
                          on
                            ? "translate-x-0 text-amber opacity-100"
                            : "-translate-x-2 opacity-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="label mt-8 pl-5 text-parchment-dim sm:pl-8">{counter}</p>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* The panel                                                   */}
          {/* ---------------------------------------------------------- */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-ink-soft">
              {/*
                Every panel is mounted and the inactive ones are faded out
                rather than one being swapped in: the drawings are markup,
                so the whole set costs one render and the cross-fade costs
                nothing at all.
              */}
              {items.map((item, index) => (
                <div
                  key={item.id}
                  aria-hidden={index !== active}
                  className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    index === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {item.panel}
                </div>
              ))}
            </div>

            {/* Captioned the way a plate is captioned in print: in the
                monospaced voice, under the image, naming what is above. */}
            <p className="mt-6 max-w-[62ch] font-mono text-sm leading-relaxed text-parchment-dim">
              {current?.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
