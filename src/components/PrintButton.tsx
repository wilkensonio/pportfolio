"use client";

import styles from "@/app/resume/resume.module.css";

export function PrintButton() {
  return (
    <button type="button" className={styles.printButton} onClick={() => window.print()}>
      Save as PDF
    </button>
  );
}
