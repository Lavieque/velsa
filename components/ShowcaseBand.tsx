import { getContent, getServices, type Locale } from "@/lib/content";
import { ServiceVisual } from "./ServiceVisual";
import { Showcase, type ShowcaseItem } from "./Showcase";

/**
 * Feeds the services band.
 *
 * Everything here is server work — reading the dictionary, drawing the
 * panels — so the client component below it receives finished markup and
 * holds nothing but which row the reader is on.
 */
export function ShowcaseBand({
  id,
  locale,
  limit,
}: {
  /** Anchor, for the menu to land on. */
  id?: string;
  locale: Locale;
  limit?: number;
}) {
  const content = getContent(locale);
  const { sectionLabels, ui } = content;
  const pad = (n: number) => String(n).padStart(2, "0");

  const all = getServices(locale);
  const services = limit ? all.slice(0, limit) : all;

  const items: ShowcaseItem[] = services.map((service, index) => ({
    id: service.id,
    slug: service.slug,
    index: pad(index + 1),
    title: service.title,
    note: service.description,
    panel: (
      <ServiceVisual
        id={service.id}
        icon={service.icon}
        title={service.title}
        alt={ui.alt}
        instance="band"
      />
    ),
  }));

  return (
    <Showcase
      id={id}
      label={sectionLabels.services}
      counter={`${pad(1)} — ${pad(items.length)}`}
      items={items}
    />
  );
}
