import Image from "next/image";
import type { Screenshot } from "@/types/project";
import styles from "./ProjectScreenshot.module.css";

export function ProjectScreenshot({ screenshot }: { screenshot?: Screenshot }) {
  return (
    <div className={styles.frame}>
      {screenshot ? (
        <Image
          src={screenshot.src}
          alt={screenshot.description}
          fill
          sizes="(max-width: 1232px) 100vw, 1184px"
        />
      ) : (
        <span className={styles.placeholder}>[Large screenshot of your app]</span>
      )}
    </div>
  );
}
