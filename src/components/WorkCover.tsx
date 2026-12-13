import { useState } from "react";
import type { Project } from "@/types";
import styles from "./WorkCover.module.css";

/**
 * The preview image for a project, in order of preference:
 *   1. an explicit local screenshot
 *   2. the live site's OG image
 *   3. the project's title set on a plain surface
 *
 * A remote image that fails at runtime falls back to the title card, so a
 * removed OG image never leaves a broken icon behind.
 */
export function WorkCover({
  project,
  priority = false,
  size = "full",
}: {
  project: Project;
  priority?: boolean;
  /** "thumb" is the small picture in a row of the home page's works table. */
  size?: "full" | "thumb";
}) {
  const src = project.screenshot ?? project.ogImage;
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={styles.fallback} data-size={size}>
        <span className={styles.fallbackTitle} data-pixel="">
          {project.title}
        </span>
        <span className={styles.fallbackMeta}>{project.year}</span>
      </div>
    );
  }

  return (
    <img
      className={styles.image}
      src={src}
      data-effect={project.hoverEffect}
      data-size={size}
      alt={size === "thumb" ? "" : `${project.title} 的網站預覽`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
