import Image from "next/image";
import styles from "./MockupFrame.module.css";

type Variant = "browser" | "mobile";

interface MockupFrameProps {
  variant?:   Variant;
  src?:       string;
  alt?:       string;
  children?:  React.ReactNode;
  className?: string;
}

export default function MockupFrame({
  variant   = "browser",
  src,
  alt       = "",
  children,
  className = "",
}: MockupFrameProps) {
  if (variant === "mobile") {
    return (
      <div className={`${styles.mobile} ${className}`}>
        <div className={styles.mobileTop}>
          <div className={styles.mobilePill} />
        </div>
        <div className={styles.mobileViewport}>
          {src ? (
            <Image src={src} alt={alt} fill className={styles.viewportImage} sizes="240px" />
          ) : (
            children
          )}
        </div>
        <div className={styles.mobileBottom}>
          <div className={styles.homeBar} />
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.browser} ${className}`}>
      <div className={styles.browserBar}>
        <div className={styles.dots}>
          <span className={`${styles.dot} ${styles.red}`}    aria-hidden="true" />
          <span className={`${styles.dot} ${styles.yellow}`} aria-hidden="true" />
          <span className={`${styles.dot} ${styles.green}`}  aria-hidden="true" />
        </div>
        <div className={styles.urlBar} aria-hidden="true" />
      </div>
      <div className={styles.browserViewport}>
        {src ? (
          <Image src={src} alt={alt} fill className={styles.viewportImage} sizes="(max-width: 900px) 100vw, 700px" />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
