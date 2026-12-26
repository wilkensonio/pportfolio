import type { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectCardList.module.css";

type ProjectCardListProps = {
  projects: Project[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function ProjectCardList({ projects, selectedId, onSelect }: ProjectCardListProps) {
  return (
    <div className={styles.list}>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          isSelected={project.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
