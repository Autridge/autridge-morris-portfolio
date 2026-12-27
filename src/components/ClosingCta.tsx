import React from "react";
import { SITE_CONFIG } from "../data/content";
import { Reveal } from "./Reveal";
import styles from "./ClosingCta.module.css";

export const ClosingCta: React.FC = () => {
  return (
    <Reveal direction="scale" distance={16}>
      <section
        id="contact"
        className={styles.section}
        aria-labelledby="contact-cta-heading"
      >
        <div className={styles.inner}>
          <span className={styles.eyebrow}>(06) NEXT BUILD</span>

          <h2 id="contact-cta-heading" className={styles.heading}>
            Let's build
            <span className={styles.limePeriod} aria-hidden="true" />
          </h2>

          <p className={styles.lead}>
            Need a NestJS or Java backend built cleanly, a visual identity with
            structure behind it, or both from one desk? Send a short brief.
          </p>

          <div className={styles.actions}>
            <a
              className={styles.emailLink}
              href={`mailto:${SITE_CONFIG.contact.email}`}
            >
              <span>{SITE_CONFIG.contact.email}</span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </a>

            <div className={styles.secondaryLinks}>
              <a
                href={SITE_CONFIG.contact.behance}
                target="_blank"
                rel="noreferrer noopener"
              >
                Behance Portfolio <span aria-hidden="true">↗</span>
              </a>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
};
