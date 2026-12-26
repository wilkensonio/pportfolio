import type { Project } from "@/types/project";
import styles from "./ProjectFacts.module.css";

type ProjectFactsProps = {
  project: Pick<Project, "problem" | "result">;
};

export function ProjectFacts({ project }: ProjectFactsProps) {
  const facts = [
    { label: "Problem", text: project.problem },
    { label: "Result", text: project.result },
  ];

  return (
    <dl className={styles.facts}>
      {facts.map((fact) => (
        <div key={fact.label} className={styles.fact}>
          <dt className={styles.label}>{fact.label}</dt>
          <dd className={styles.text}>{fact.text}</dd>
        </div>
      ))}
    </dl>
  );
}
