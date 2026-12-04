import { Fragment } from "react";

/**
 * A continuous strip of names.
 *
 * The list is rendered twice. The first copy is the content; the second is
 * `aria-hidden`, because it exists only so that the track can slide a full
 * copy to the left and arrive back where it began. A screen reader hears the
 * names once.
 */
export function Marquee({
  items,
  label,
  duration = "48s",
}: {
  items: string[];
  /** Names the strip for assistive technology. */
  label: string;
  duration?: string;
}) {
  const track = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="marquee-track"
      style={{ animationDuration: duration }}
    >
      {items.map((item, index) => (
        <Fragment key={`${index}-${item}`}>
          <li className="font-display text-2xl text-parchment/80 sm:text-3xl">{item}</li>
          <li aria-hidden className="text-amber/60">
            &#10033;
          </li>
        </Fragment>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={label}
      className="border-y border-line bg-ink-soft/40 py-8"
      style={{ "--marquee-gap": "3rem" } as React.CSSProperties}
    >
      <div className="marquee">
        {track(false)}
        {track(true)}
      </div>
    </section>
  );
}
