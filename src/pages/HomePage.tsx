import React from "react";
import { Link } from 'react-router-dom';
import {
  APPROACH_COPY,
  DISCIPLINES,
  PROJECTS,
  SITE_CONFIG,
  TECH_STACK,
  TIMELINE_ENTRIES,
} from "../data/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { DisciplinesAccordion } from "../components/DisciplinesAccordion";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { Hero } from "../components/hero/Hero";
import { Layout } from "../components/Layout";
import { Reveal } from "../components/Reveal";
import { StackCardDeck } from "../components/StackCardDeck";
import { StackStrip } from "../components/StackStrip";
import { SectionHeader } from "../components/SectionHeader";
import styles from "./HomePage.module.css";

export const HomePage: React.FC = () => {
  usePageMeta(
    `${SITE_CONFIG.fullName} — ${SITE_CONFIG.roleLine}`,
    `${SITE_CONFIG.tagline} NestJS, Node.js, Java, TypeScript, and brand identity systems.`,
  );

  return (
    <Layout backdropGlyphs={["A", "M"]}>
      <Hero />
      <div className={styles.sections}>
        {/* 1. HOW I WORK — SINGLE EDITORIAL STATEMENT */}
        <Reveal distance={14}>
          <section
            id="approach"
            aria-labelledby="how-i-work-heading"
            className={styles.approachSection}
          >
            <div className={styles.approachGutter}>
              <span className="index-marker">{APPROACH_COPY.index}</span>
              <span id="how-i-work-heading" className="eyebrow">
                {APPROACH_COPY.eyebrow}
              </span>
              <span className={styles.approachMeta}>{APPROACH_COPY.meta}</span>
            </div>

            <p className={styles.approachParagraph}>
              {APPROACH_COPY.segments.map((seg, idx) =>
                seg.strong ? (
                  <strong key={idx} className={styles.approachStrong}>
                    {seg.text}
                  </strong>
                ) : (
                  <React.Fragment key={idx}>{seg.text}</React.Fragment>
                ),
              )}
            </p>
          </section>
        </Reveal>

        {/* 2. DISCIPLINES ACCORDION */}
        <Reveal>
          <section id="disciplines" aria-labelledby="disciplines-heading">
            <SectionHeader
              headingId="disciplines-heading"
              eyebrow="(01) All in one place"
              title="Disciplines"
              count={DISCIPLINES.length}
              blurb="Backend engineering is my deepest technical strength, paired directly with graphic and brand design."
            />
            <DisciplinesAccordion />

          </section>
        </Reveal>

        {/* 3. STACK STRIP */}
        <section id="tools" aria-labelledby="stack-heading">
          <Reveal>
            <SectionHeader
              headingId="stack-heading"
              eyebrow="(02) Core stack"
              title="Tools"
              count={TECH_STACK.length}
              blurb="Fluent in TypeScript, JavaScript, and Java. Daily work spans NestJS, Node/Express, React, and Adobe Creative Suite."
            />
          </Reveal>

          <StackStrip />
        </section>

        {/* 4. SELECTED WORK (STACKING CARDS) */}
        <section id="work" aria-labelledby="selected-work-heading">
          <Reveal>
            <SectionHeader
              headingId="selected-work-heading"
              eyebrow="(03) Dual track"
              title="Projects"
              count={PROJECTS.length}
              blurb="Brand identities and visual systems alongside modular backend services and full-stack builds."
            />
          </Reveal>

          <StackCardDeck />
        </section>

        {/* 5. EXPERIENCE TIMELINE (Scroll-drawn spine + milestone ignition) */}
        <section id="experience" aria-labelledby="experience-heading">
          <Reveal>
            <SectionHeader
              headingId="experience-heading"
              eyebrow="(05) Chronology"
              title="Experience"
              count={TIMELINE_ENTRIES.length}
              blurb="Design practice, engineering milestones, and education across Monrovia and Kigali."
            />
          </Reveal>

          <ExperienceTimeline />
        </section>

        {/* 6. CLOSING CONTACT CTA */}
        <Reveal direction="scale" distance={16}>
          <section id="contact" aria-labelledby="contact-cta-heading">
            <div className={styles.ctaBox}>
              <div>
                <span className="eyebrow">
                  (06) Next build
                </span>
                <h2
                  id="contact-cta-heading"
                  className="display-heading"
                  style={{ marginTop: "0.75rem" }}
                >
                  Let's build<span className={styles.limePeriod}>▪</span>
                </h2>
                <p className={styles.ctaLead}>{SITE_CONFIG.heroSubcopy}</p>
              </div>

              <div className={styles.ctaActions}>
                <a className={styles.emailLink} href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email} →</a>
                <div className={styles.secondaryLinks}>
                  <a href={SITE_CONFIG.contact.behance} target="_blank" rel="noreferrer noopener">Behance ↗</a>
                  <a href={SITE_CONFIG.contact.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn ↗</a>
                  <Link to="/about">About →</Link>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </Layout>
  );
};
