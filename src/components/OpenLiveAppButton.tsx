import styles from "./OpenLiveAppButton.module.css";

export function OpenLiveAppButton({ url }: { url?: string }) {
  if (!url) {
    return <span className={styles.inProgress}>In progress</span>;
  }

  return (
    <a className={styles.button} href={url} target="_blank" rel="noopener">
      Open live app
    </a>
  );
}
