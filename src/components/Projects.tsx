"use client";

import { useState } from "react";
import type { Project } from "@/types/project";
import { ProjectCardList } from "./ProjectCardList";
import { ProjectDetails } from "./ProjectDetails";
import styles from "./Projects.module.css";

export function Projects({ projects }: { projects: Project[] }) {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const selected = projects.find((project) => project.id === selectedId) ?? projects[0];

  return (
    <section className={styles.projects} aria-label="Projects">
      <ProjectCardList projects={projects} selectedId={selected.id} onSelect={setSelectedId} />
      <ProjectDetails project={selected} />
    </section>
  );
}
