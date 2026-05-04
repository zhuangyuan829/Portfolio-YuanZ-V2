import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size    = "sm" | "md" | "lg";

interface ButtonProps {
  variant?:   Variant;
  size?:      Size;
  href?:      string;
  onClick?:   React.MouseEventHandler<HTMLButtonElement>;
  type?:      "button" | "submit" | "reset";
  disabled?:  boolean;
  className?: string;
  children:   React.ReactNode;
}

export default function Button({
  variant   = "primary",
  size      = "md",
  href,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const cls = [styles.base, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={cls}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
