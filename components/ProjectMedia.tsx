import Image from "next/image";
import type { Content, Project } from "@/lib/content";
import { ProjectVisual } from "./ProjectVisual";

/** Listing card: half-width 3:2 frame; a wider source is covered into it (2.17:1 is ~1.45x). */
const cardSizes = "(min-width: 1600px) 1020px, (min-width: 768px) 72vw, 145vw";

export function ProjectMedia({
  project,
  priority,
  allowVideo = false,
  alt,
  sizes = cardSizes,
  fit = "cover",
  position = "center",
  quality = 90,
}: {
  project: Project;
  priority?: boolean;
  /** Only the project detail page plays the video; listings use the poster image. */
  allowVideo?: boolean;
  alt: Content["ui"]["alt"];
  /**
   * Width the image is actually drawn at, not the frame's. A screenshot wider
   * than its frame is scaled past it by object-cover, so the browser needs a
   * larger file than the frame width suggests.
   */
  sizes?: string;
  /** `contain` shows the whole screenshot instead of cropping it. */
  fit?: "cover" | "contain";
  /** Where a cropped screenshot is anchored. `top` keeps the page header. */
  position?: "center" | "top";
  quality?: 75 | 90 | 95;
}) {
  if (allowVideo && project.video) {
    return (
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster={project.image}
        aria-label={alt.projectVideo(project.title)}
      >
        <source src={project.video} type="video/mp4" />
      </video>
    );
  }

  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={alt.projectScreenshot(project.title)}
        fill
        sizes={sizes}
        quality={quality}
        className={`${fit === "contain" ? "object-contain" : "object-cover"} ${
          position === "top" ? "object-top" : ""
        }`}
        priority={priority}
      />
    );
  }

  return (
    <ProjectVisual
      visual={{
        slug: project.slug,
        title: project.title,
        label: project.year,
        tag: project.tags[0],
        palette: project.palette,
        pattern: project.pattern,
      }}
      alt={alt}
    />
  );
}
