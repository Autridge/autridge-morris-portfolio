import type { FC } from "react";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  blurb: string;
  count?: number;
  eyebrow: string;
  headingId: string;
  title: string;
}

export const SectionHeader: FC<SectionHeaderProps> = ({
  blurb,
  count,
  eyebrow,
  headingId,
  title,
}) => (
  <header className={styles.sectionHeader}>
    <span className={styles.eyebrow}>{eyebrow}</span>
    <div className={styles.titleWrap}>
      <h2 id={headingId} className={styles.title}>
        {title}
        <span className={styles.limeDot} aria-hidden="true" />
      </h2>
      {count !== undefined && <span className={styles.count}>({count})</span>}
    </div>
    <p className={styles.blurb}>{blurb}</p>
  </header>
);
