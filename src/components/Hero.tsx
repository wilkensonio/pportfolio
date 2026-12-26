import styles from "./Hero.module.css";

export function Hero({ tagline }: { tagline: string }) {
  return (
    <section className={styles.hero}>
      <h1 className={styles.headline}>Don’t just read about my work. Watch it run.</h1>
      <p className={styles.tagline}>{tagline}</p>
    </section>
  );
}
