import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import {
  getContent,
  getProducts,
  getProjects,
  getServices,
  type Locale,
} from "@/lib/content";
import { Orbit, type OrbitItem } from "./Orbit";
import { ProductVisual } from "./ProductVisual";
import { ProjectMedia } from "./ProjectMedia";
import { ServiceVisual } from "./ServiceVisual";

/**
 * Wraps the orbit stage around whichever body of work the page is about.
 *
 * It is the same band in three places — the work, the services, the
 * products — because all three make the same claim: here is the body of
 * it, more than fits on a screen. What changes is what is on the cards.
 *
 * On the index pages the ring is the navigation. Every card is a real
 * link, captioned with the name and the category, so the page needs no
 * second list of the same things underneath it. On the home page the work
 * ring is decoration instead, and the list that follows does the linking.
 */

/**
 * A card: a picture above, what it is below.
 *
 * The cards are small — this is the template's own 260px — so the picture
 * is contained rather than cropped. A crop at this size shows a corner of
 * a screenshot and reads as nothing at all, where the whole frame still
 * reads as a site, a dashboard, a mark. Keeping the words out of the image
 * and on their own panel is what buys the room to say more than a name.
 */
function Face({
  meta,
  title,
  note,
  foot,
  tall = false,
  children,
}: {
  meta: string;
  title: string;
  note: string;
  foot?: string;
  /** Gives the picture more of the card, where the picture carries it. */
  tall?: boolean;
  /** The picture. */
  children: ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col">
      {/* The picture pane. Inset, so the contained image has air around it
          and the card still reads as a card and not as a photograph. */}
      <div
        className={`relative shrink-0 overflow-hidden border-b border-line bg-ink p-5 ${
          tall ? "h-[60%]" : "h-[52%]"
        }`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[9px]">
          {children}
        </div>
      </div>

      {/* The panel. */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-6">
        <div className="flex items-start justify-between gap-3">
          {/* One line. Some categories are long enough to wrap to two, and
              a second line here pushes the rest of the panel out of the
              card, which has nowhere to go. */}
          <span className="label truncate text-[0.875rem] text-amber-soft">{meta}</span>
          <ArrowUpRight
            aria-hidden
            strokeWidth={1.5}
            className="h-7 w-7 shrink-0 text-parchment-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
          />
        </div>

        <h3 className="truncate font-display text-[1.75rem] leading-[1.15] tracking-[-0.02em] text-parchment">
          {title}
        </h3>

        {/* Clamped. The card is a promise of the page, not a substitute
            for it, and everything here has to fit inside a fixed height. */}
        <p className={`text-[1.0625rem] leading-snug text-parchment-dim ${tall ? "line-clamp-2" : "line-clamp-3"}`}>
          {note}
        </p>

        {foot && (
          <span className="label mt-auto text-[0.875rem] text-parchment-dim/60">
            {foot}
          </span>
        )}
      </div>
    </div>
  );
}

/** A card that is a link, for the rings that are the page's navigation. */
function Card({
  href,
  children,
}: {
  href: React.ComponentProps<typeof Link>["href"];
  children: ReactNode;
}) {
  return (
    <Link href={href} className="group block h-full w-full">
      {children}
    </Link>
  );
}

export function OrbitGallery({
  id,
  locale,
  kind,
  headingLevel = "h2",
}: {
  /** Anchor, for the menu to land on when the band lives on the home page. */
  id?: string;
  locale: Locale;
  kind: "work" | "services" | "products";
  /** `h1` when the band opens an index page. */
  headingLevel?: "h1" | "h2";
}) {
  const content = getContent(locale);
  const { ui, sectionLabels } = content;
  const pad = (n: number) => String(n).padStart(2, "0");

  let items: OrbitItem[] = [];
  let label = "";
  let title = "";
  let subtitle: string | undefined;

  if (kind === "work") {
    items = getProjects(locale).map((project) => ({
      id: project.id,
      visual: (
        <Card href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}>
          <Face
            meta={project.category}
            title={project.title}
            note={project.summary}
            tall
          >
            {/*
              The screenshots are taken at a viewport of 1000 CSS pixels,
              not 1920, and at three times the pixel density. The viewport
              is the part that matters: a page laid out for 1920 and shown
              in a pane this size puts its menu and its body copy inside two
              or three pixels of type, and no amount of file resolution
              makes letters that small readable. A narrower viewport makes
              the page's own type bigger relative to the frame.

              On top of that the image is cropped to the top and scaled past
              the pane from its top-left corner, so what survives is the
              part that identifies the site — the header, the first words of
              the first screen — at roughly two thirds of the size the page
              itself draws them.
            */}
            <div className="absolute inset-0 origin-top-left scale-[1.25]">
              <ProjectMedia
                project={project}
                alt={ui.alt}
                sizes="1080px"
                position="top"
                quality={95}
              />
            </div>
          </Face>
        </Card>
      ),
    }));
    label = sectionLabels.work;
    title = content.projects.headline;
  }

  if (kind === "services") {
    const services = getServices(locale);
    items = services.map((service, index) => ({
      id: service.id,
      visual: (
        <Card href={{ pathname: "/services/[slug]", params: { slug: service.slug } }}>
          <Face
            meta={`${pad(index + 1)} / ${pad(services.length)}`}
            title={service.title}
            note={service.description}
          >
            <ServiceVisual
              id={service.id}
              icon={service.icon}
              title={service.title}
              alt={ui.alt}
              instance="ring"
            />
          </Face>
        </Card>
      ),
    }));
    label = sectionLabels.services;
    title = content.services.headline;
    subtitle = content.services.intro;
  }

  if (kind === "products") {
    items = getProducts(locale).map((product) => ({
      id: product.id,
      visual: (
        <Card href={{ pathname: "/products/[slug]", params: { slug: product.slug } }}>
          <Face
            meta={product.category}
            title={product.name}
            note={product.headline}
            foot={product.tags[0]}
          >
            <ProductVisual product={product} alt={ui.alt} />
          </Face>
        </Card>
      ),
    }));
    label = sectionLabels.products;
    title = content.products.headline;
    subtitle = content.products.intro;
  }

  // A ring of two reads as two cards passing each other, not as an orbit.
  if (items.length < 3) return null;

  return (
    <Orbit
      id={id}
      items={items}
      label={label}
      title={title}
      subtitle={subtitle}
      counterLabel={label}
      titleAs={headingLevel}
      interactive
    />
  );
}
