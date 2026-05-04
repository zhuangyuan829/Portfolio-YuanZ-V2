import Link from "next/link";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "ghost";
type ButtonSize    = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?:    ButtonSize;
  className?: string;
  children: React.ReactNode;
}

interface ButtonAsButton extends BaseProps {
  as?: "button";
  href?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

interface ButtonAsLink extends BaseProps {
  as: "link";
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({
  variant  = "primary",
  size     = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (rest.as === "link") {
    return (
      <Link href={rest.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { as: _as, ...buttonProps } = rest as ButtonAsButton & { as?: "button" };
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
