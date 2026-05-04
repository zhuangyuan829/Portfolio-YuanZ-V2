import styles from "./StatCard.module.css";

type TrendDirection = "up" | "down";

interface StatCardProps {
  value:        string;
  label:        string;
  description?: string;
  trend?: {
    direction: TrendDirection;
    label:     string;
  };
  className?: string;
}

export default function StatCard({
  value,
  label,
  description,
  trend,
  className = "",
}: StatCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {trend && (
          <span
            className={`${styles.trend} ${
              trend.direction === "up" ? styles.trendUp : styles.trendDown
            }`}
          >
            {trend.direction === "up" ? "↑" : "↓"} {trend.label}
          </span>
        )}
      </div>
      <p className={styles.label}>{label}</p>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
