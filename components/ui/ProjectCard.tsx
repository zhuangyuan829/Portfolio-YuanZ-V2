import Link from "next/link";
import Image from "next/image";
import Tag from "./Tag";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  title:            string;
  description:      string;
  tags?:            string[];
  year?:            string;
  role?:            string;
  image?:           string;
  placeholderColor?: string;
  href?:            string;
  className?:       string;
}

export default function ProjectCard({
  title,
  description,
  tags          = [],
  year,
  role,
  image,
  placeholderColor,
  href,
  className = "",
}: ProjectCardProps) {
  const content = (
    <>
      <div
        className={styles.thumbnail}
        style={
          !image && placeholderColor
            ? { background: placeholderColor }
            : undefined
        }
      >
        {image && (
          <Image
            src={image}
            alt={title}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}
      </div>

      <div className={styles.content}>
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((t) => (
              <Tag key={t} variant="default" size="sm">
                {t}
              </Tag>
            ))}
          </div>
        )}

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        {(year || role) && (
          <div className={styles.meta}>
            {role && <span>{role}</span>}
            {year && role && <span className={styles.dot}>·</span>}
            {year && <span>{year}</span>}
          </div>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${styles.card} ${styles.linked} ${className}`}>
        {content}
      </Link>
    );
  }

  return <div className={`${styles.card} ${className}`}>{content}</div>;
}
