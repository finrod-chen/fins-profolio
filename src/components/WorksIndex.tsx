import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { categories } from "@/data/projects";
import { WorkCover } from "@/components/WorkCover";
import styles from "./WorksIndex.module.css";

const statusText: Record<Project["status"], { zh: string; en: string }> = {
  live: { zh: "上線", en: "LIVE" },
  draft: { zh: "整備中", en: "DRAFT" },
  archived: { zh: "歸檔", en: "ARCHIVED" },
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Every work as one row of an instrument table: code, title and tagline,
 * category, year and status. The category buttons filter the rows; the
 * first render (and the prerendered page) shows them all, so every work and
 * its detail link is in the HTML. Codes follow the order of `projects`, so a
 * work keeps its code whatever the filter.
 */
export function WorksIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Project["category"] | "All">("All");

  // Only categories that hold at least one work get a button, so no filter
  // ever comes up empty.
  const options = useMemo(
    () => ["All" as const, ...categories.filter((c) => projects.some((p) => p.category === c))],
    [projects],
  );

  const rows = useMemo(
    () =>
      projects
        .map((project, index) => ({ project, code: `F-${pad(index + 1)}` }))
        .filter(({ project }) => filter === "All" || project.category === filter),
    [filter, projects],
  );

  return (
    <section className={styles.panel} aria-labelledby="works-heading">
      <div className={styles.head}>
        <h2 id="works-heading" className="panel-title">
          Works index // <span className={styles.zh}>作品一覽</span>
        </h2>
        <div className={styles.filters} role="group" aria-label="作品分類">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              className={styles.filter}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option === "All" ? "ALL 全部" : option}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.count} aria-live="polite">
        顯示 {rows.length} / {projects.length} 個作品
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col" className={`${styles.codeCol} ${styles.hideSm}`}>Code</th>
              <th scope="col" className={`${styles.thumbCol} ${styles.hideSm}`}>
                <span className="sr-only">預覽圖</span>
              </th>
              <th scope="col">作品 Work</th>
              <th scope="col" className={styles.hideSm}>類別</th>
              <th scope="col" className={styles.hideSm}>年份</th>
              <th scope="col" className={styles.statusCol}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ project, code }) => {
              const status = statusText[project.status];
              return (
                <tr key={project.id} className={styles.row}>
                  <td className={`${styles.code} ${styles.hideSm}`}>{code}</td>
                  <td className={`${styles.thumbCol} ${styles.hideSm}`}>
                    {/* The title link below is the one in the tab order; this
                        is the same link as a bigger target for a tap. */}
                    <Link to={`/work/${project.id}`} className={styles.thumb} tabIndex={-1} aria-hidden="true">
                      <WorkCover project={project} size="thumb" />
                    </Link>
                  </td>
                  <td>
                    {/* On a phone the cover moves here, the full width of the
                        column, since a side thumbnail is too small to read. */}
                    <Link to={`/work/${project.id}`} className={styles.thumbInline} tabIndex={-1} aria-hidden="true">
                      <WorkCover project={project} size="thumb" />
                    </Link>
                    <Link to={`/work/${project.id}`} className={styles.title}>
                      {project.title}
                    </Link>
                    <p className={styles.tagline}>{project.tagline}</p>
                    {project.url && (
                      <a
                        className={styles.site}
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.linkLabel ?? "前往網站"}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </td>
                  <td className={`${styles.meta} ${styles.hideSm}`}>{project.category}</td>
                  <td className={`${styles.meta} ${styles.hideSm}`}>{project.year}</td>
                  <td className={styles.statusCol}>
                    <span className={styles.status} data-status={project.status}>
                      {status.zh} {status.en}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
