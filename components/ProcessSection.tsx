import { getContent, type Locale } from "@/lib/content";
import { Process } from "./Process";

/** Reads the dictionary and hands the finished copy to the pinned track. */
export function ProcessSection({ locale }: { locale: Locale }) {
  const { process, sectionLabels } = getContent(locale);

  return (
    <Process
      label={sectionLabels.process}
      headline={process.headline}
      steps={process.steps}
    />
  );
}
