import styles from "./Divider.module.css";

interface DividerProps {
  label?:     string;
  className?: string;
}

export default function Divider({ label, className = "" }: DividerProps) {
  if (label) {
    return (
      <div className={`${styles.labeled} ${className}`} role="separator">
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.label}>{label}</span>
        <span className={styles.line} aria-hidden="true" />
      </div>
    );
  }

  return <hr className={`${styles.divider} ${className}`} />;
}
