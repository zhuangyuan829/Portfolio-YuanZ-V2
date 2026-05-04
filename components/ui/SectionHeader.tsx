import styles from "./SectionHeader.module.css";

type Align = "left" | "center";
type Size  = "sm" | "md" | "lg";

interface SectionHeaderProps {
  eyebrow?:    string;
  headline:    string;
  descriptor?: string;
  align?:      Align;
  size?:       Size;
  className?:  string;
}

export default function SectionHeader({
  eyebrow,
  headline,
  descriptor,
  align     = "left",
  size      = "md",
  className = "",
}: SectionHeaderProps) {
  const cls = [
    styles.root,
    styles[align],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.headline}>{headline}</h2>
      {descriptor && <p className={styles.descriptor}>{descriptor}</p>}
    </div>
  );
}
