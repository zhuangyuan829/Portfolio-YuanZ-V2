import Button from "@/components/Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.section} aria-label="Introduction">
      <div className={`${styles.inner} container`}>

        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span className={styles.eyebrowText}>Available for work</span>
        </div>

        <h1 className={styles.headline}>
          Design meets<br />
          <em className={styles.headlineItalic}>intention.</em>
        </h1>

        <p className={styles.descriptor}>
          I build digital products where form and function are inseparable —
          interfaces that think clearly and feel right.
        </p>

        <div className={styles.actions}>
          <Button as="link" href="/work" size="lg">
            View work
          </Button>
          <Button as="link" href="/about" variant="ghost" size="lg">
            About me
          </Button>
        </div>

        <div className={styles.scrollHint} aria-hidden="true">
          <span className={styles.scrollLine} />
        </div>

      </div>
    </section>
  );
}
