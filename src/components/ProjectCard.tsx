import type { Project } from "@/types/project";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  isSelected: boolean;
  onSelect: (id: string) => void;
};

export function ProjectCard({ project, isSelected, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      aria-pressed={isSelected}
      onClick={() => onSelect(project.id)}
    >
      <span className={styles.name}>{project.name}</span>
      <span className={styles.summary}>{project.summary}</span>
    </button>
  );
}
