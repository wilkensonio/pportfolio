import type { Project } from "@/types/project";
import { OpenLiveAppButton } from "./OpenLiveAppButton";
import { ProjectFacts } from "./ProjectFacts";
import { ProjectScreenshot } from "./ProjectScreenshot";
import styles from "./ProjectDetails.module.css";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <article className={styles.details} aria-live="polite">
      <div className={styles.titleRow}>
        <h2 className={styles.title}>{project.name}</h2>
        <OpenLiveAppButton url={project.liveUrl} />
      </div>
      <ProjectScreenshot screenshot={project.screenshot} />
      <ProjectFacts project={project} />
    </article>
  );
}
