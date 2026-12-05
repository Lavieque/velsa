import { getContent, type Locale } from "@/lib/content";
import { Problems } from "./Problems";

/** Reads the dictionary and hands the finished copy to the pinned band. */
export function ProblemsSection({ locale }: { locale: Locale }) {
  const { about, problems, sectionLabels } = getContent(locale);

  return (
    <Problems
      label={sectionLabels.problems}
      claim={about.brandHeadline}
      lead={problems.headline}
      items={problems.items}
    />
  );
}
