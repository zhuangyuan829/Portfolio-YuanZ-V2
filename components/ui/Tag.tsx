import styles from "./Tag.module.css";

type Variant = "default" | "accent" | "success" | "warning" | "error" | "dark";
type Size    = "sm" | "md";

interface TagProps {
  variant?:   Variant;
  size?:      Size;
  className?: string;
  children:   React.ReactNode;
}

export default function Tag({
  variant   = "default",
  size      = "sm",
  className = "",
  children,
}: TagProps) {
  const cls = [styles.tag, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  return <span className={cls}>{children}</span>;
}
