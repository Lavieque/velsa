"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A ring of cards turning around the reader, driven by the page scroll.
 *
 * The section is three screens tall and the stage inside it is sticky, so
 * scrolling through the section turns the ring rather than moving it. The
 * reader is not trapped — the page scrolls normally the whole way, and
 * flicking past costs them one gesture — but for as long as they are inside
 * the band the work orbits them, with the heading held in the middle of it.
 *
 * Every card is positioned by one transform written straight to the node on
 * each frame. There is no state, no re-render and no layout read in the
 * loop: the only measurement is the section's own rectangle, taken once a
 * frame, which is what the scroll position has to come from.
 */

/**
 * Width of a card, in CSS pixels.
 *
 * This is the size of the card at the FRONT of the ring, not a base the
 * perspective then enlarges. That distinction is the whole reason the
 * pictures are sharp: a card laid out at 260px and shown at a perspective
 * scale of 1.55 is 260px of raster stretched over 403px of screen, and no
 * source image, quality setting or `sizes` can put back pixels the layout
 * never had. So the depth scale is normalised to end at 1 — the nearest
 * card renders one layout pixel per screen pixel and every other card is
 * downsampled, which is the direction that looks good.
 */
const CARD_W = 520;
const CARD_RATIO = 1.15;
/** Radius of the ring, as a fraction of the stage width. */
const RADIUS = 0.4;
/** How far the ring is tipped towards the reader, in degrees. */
const TILT = 16;
const PERSPECTIVE = 1400;
/** Turns of the ring across one pass of the section. */
const SCROLL_TURNS = 0.75;
/** Turns per second while the reader is still. */
const IDLE_SPEED = 0.06;
/** 0 is instant, 1 is syrup. */
const SMOOTHING = 0.6;
/** How far the back of the ring sinks into the page colour. */
const DEPTH_DIM = 0.7;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export type OrbitItem = {
  id: string;
  /**
   * The card face. When the ring is the page's navigation this is the whole
   * link — image, title and all — rendered on the server.
   */
  visual: ReactNode;
};

export function Orbit({
  id,
  items,
  label,
  title,
  subtitle,
  counterLabel,
  titleAs: Title = "h2",
  interactive = false,
  children,
}: {
  /** Anchor, for the menu to land on when this band lives on the home page. */
  id?: string;
  items: OrbitItem[];
  label: string;
  title: string;
  subtitle?: string;
  /** `h1` when this band is the page's own title. */
  titleAs?: "h1" | "h2";
  /** Names the counter in the corner, e.g. "Selected work". */
  counterLabel: string;
  /**
   * True when the cards are the page's real links rather than a picture of
   * them. It decides whether the stage is announced or hidden.
   */
  interactive?: boolean;
  /** Anything that follows the stage. */
  children?: ReactNode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);

  const count = items.length;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || count === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let stageWidth = stage.clientWidth || 1;
    const resize = new ResizeObserver(() => {
      stageWidth = stage.clientWidth || 1;
    });
    resize.observe(stage);

    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(section);

    let front = -1;

    function place(angle: number, progress: number) {
      const scaleBase = clamp(stageWidth / 1440, 0.5, 1.15);
      const cardH = CARD_W * CARD_RATIO;
      const radius = stageWidth * RADIUS;
      const tilt = (TILT * Math.PI) / 180;
      const cos = Math.cos(tilt);
      const sin = Math.sin(tilt);

      // The scale the nearest card would be given by the perspective divide.
      // Every card's scale is divided by it, so the front of the ring lands
      // on 1 and nothing is ever enlarged.
      const maxScale = PERSPECTIVE / Math.max(60, PERSPECTIVE - radius * cos);

      let nearest = 0;
      let nearestDepth = -Infinity;

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const a = angle + (i / count) * Math.PI * 2;
        const x = Math.sin(a) * radius;
        const depth = Math.cos(a) * radius;

        // The ring is tipped, so depth contributes to the vertical position
        // as well as to the distance from the camera.
        const y = depth * sin * 0.6;
        const z = depth * cos;

        // Perspective divide, done by hand: a card at the back is smaller
        // because it is further away, not because it was told to be.
        const scale = PERSPECTIVE / Math.max(60, PERSPECTIVE - z) / maxScale;
        const t = (depth / radius + 1) / 2;

        card.style.transform =
          `translate3d(${(x * scale - CARD_W / 2).toFixed(2)}px, ` +
          `${(y * scale - cardH / 2).toFixed(2)}px, 0) ` +
          `scale(${(scale * scaleBase).toFixed(4)}) ` +
          `perspective(${PERSPECTIVE}px) rotateY(${(-Math.sin(a) * 28).toFixed(2)}deg)`;
        card.style.zIndex = String(Math.round(t * 1000));
        if (card.style.opacity !== "1") card.style.opacity = "1";

        const dim = dimRefs.current[i];
        if (dim) dim.style.opacity = ((1 - t) * DEPTH_DIM).toFixed(3);

        if (depth > nearestDepth) {
          nearestDepth = depth;
          nearest = i;
        }
      }

      const heading = headingRef.current;
      if (heading) {
        const in_ = clamp(progress * 4, 0, 1);
        heading.style.transform = `translate3d(0, ${((1 - in_) * 24).toFixed(2)}px, 0)`;
        // It starts well lit rather than almost out: on an index page this
        // block is the page's own h1, and the reader arrives at the top of
        // the section, where the progress is still zero.
        heading.style.opacity = (0.72 + in_ * 0.28).toFixed(3);
      }

      if (nearest !== front && counterRef.current) {
        front = nearest;
        counterRef.current.textContent =
          `${String(nearest + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      }
    }

    let frame = 0;
    let last = performance.now();
    let idle = 0;
    let eased = -1;

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;

      const rect = section!.getBoundingClientRect();
      const span = Math.max(1, rect.height - (window.innerHeight || rect.height));
      const progress = clamp(-rect.top / span, 0, 1);

      if (eased < 0) eased = progress;
      // Frame-rate independent easing: the same journey takes the same time
      // at 60Hz and at 144Hz.
      const k = reduced.matches ? 1 : 1 - Math.exp(-dt * (2 + (1 - SMOOTHING) * 18));
      eased += (progress - eased) * k;
      if (!reduced.matches) idle += dt * IDLE_SPEED;

      place(-eased * SCROLL_TURNS * Math.PI * 2 - idle, eased);
    }

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
    };
  }, [count]);

  return (
    <>
    {/* The negative scroll margin cancels the page's 6rem
        `scroll-padding-top`, which is there to clear the floating header.
        It is right for an anchor inside running text; here it would land
        the reader 96px above the band, looking at the tail of the section
        before it. This stage fills the screen and centres its own content,
        so the header has nothing to cover. */}
    <section
      id={id}
      ref={sectionRef}
      className="relative h-[280vh] scroll-mt-[-6rem] border-t border-line"
    >
      <div ref={stageRef} className="sticky top-0 h-screen w-full overflow-hidden">
        {/* The light the ring turns in. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_55%,rgba(217,123,63,0.12)_0%,transparent_70%)]"
        />

        {/* The ring. Hidden from assistive technology unless the cards are
            the page's real links: a picture of the work should not be read
            out twice, once here and once in the list that follows. */}
        <div aria-hidden={!interactive} className="absolute left-1/2 top-1/2 h-0 w-0">
          {items.map((item, index) => (
            <div
              key={item.id}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="absolute left-0 top-0 overflow-hidden rounded-[16px] bg-ink-soft opacity-0 shadow-[0_46px_92px_-30px_rgba(0,0,0,0.6)] outline outline-1 -outline-offset-1 outline-line [transform-origin:50%_50%]"
              style={{ width: CARD_W, height: CARD_W * CARD_RATIO }}
            >
              {item.visual}
              {/* Sinks the far side of the ring into the page colour, so the
                  back of the orbit does not compete with the front. */}
              <div
                ref={(node) => {
                  dimRefs.current[index] = node;
                }}
                className="pointer-events-none absolute inset-0 bg-ink opacity-0"
              />
            </div>
          ))}

        </div>

        {/* Sits in the middle of the ring's depth, not above it.

            The cards carry a z-index taken from how near they are — a
            thousand at the front, nothing at the back — so a heading at
            five hundred puts the near half of the ring in front of the
            words and the far half behind them. The ring turns through the
            title instead of around it.
            Centred, it was a title with cards parked on top of the words —
            and a short one, like a single "Products.", disappeared behind
            the front card altogether. This block is the page's own h1 on
            the index pages, so it is placed where it can be read and given
            a layer above the cards. It is outside the ring's container so
            that it is announced even when the ring itself is not. */}
        <div
          ref={headingRef}
          className="pointer-events-none absolute left-1/2 top-[7%] z-[500] w-[min(92vw,860px)] [margin-left:calc(min(92vw,860px)/-2)]"
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="label text-amber">{label}</span>
            <Title className="text-balance font-display text-[clamp(2rem,5.6vw,4.5rem)] leading-[0.98] tracking-[-0.04em] text-parchment [text-shadow:0_10px_40px_var(--color-ink)]">
              {title}
            </Title>
            {subtitle && (
              <p className="max-w-[46ch] text-pretty text-sm leading-relaxed text-parchment-dim [text-shadow:0_6px_24px_var(--color-ink)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="label absolute inset-x-8 bottom-7 flex justify-between text-parchment-dim">
          <span>{counterLabel}</span>
          <span ref={counterRef} className="tnum text-parchment">
            01 / {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>

    </section>

    {/* The ring is a picture of the work; this is the work. It sits after
        the stage as ordinary markup, so the page still has crawlable,
        keyboard reachable links to every piece. */}
    {children}
    </>
  );
}
