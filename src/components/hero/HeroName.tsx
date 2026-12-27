import React from "react";
import { SITE_CONFIG } from "../../data/content";
import styles from "./HeroName.module.css";

export const HeroName: React.FC = () => {
  const parts = SITE_CONFIG.fullName.trim().split(/\s+/);
  const firstLine = parts[0]?.toUpperCase() ?? "";
  const secondLine = parts.slice(1).join(" ").toUpperCase();

  return (
    <h1 className={styles.name}>
      <span className={styles.line}>{firstLine}</span>
      <span className={`${styles.line} ${styles.secondLine}`}>
        {secondLine}
        <span className={styles.period} aria-hidden="true" />
      </span>
    </h1>
  );
};
