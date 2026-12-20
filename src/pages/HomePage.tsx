import React, { useRef } from "react";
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
import { GlassPanel } from "../components/GlassPanel";
import { Hero } from "../components/hero/Hero";
import { Layout } from "../components/Layout";
import { MetalButton } from "../components/MetalButton";
import { MetalAccentText } from "../components/MetalSurface";
import { Reveal } from "../components/Reveal";
import { StackCardDeck } from "../components/StackCardDeck";
import { StackStrip } from "../components/StackStrip";
import styles from "./HomePage.module.css";

export const HomePage: React.FC = () => {
  usePageMeta(
    `${SITE_CONFIG.fullName} — ${SITE_CONFIG.roleLine}`,
    `${SITE_CONFIG.tagline} NestJS, Node.js, Java, TypeScript, and brand identity systems.`,
  );

  const ctaRef = useRef<HTMLDivElement | null>(null);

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
                <span className="eyebrow-dot" aria-hidden="true">
                  +
                </span>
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
            <GlassPanel elevation="base" scrim className={styles.sectionPanel}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionLeft}>
                  <span className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true">
                      +
                    </span>
                    All in one place
                  </span>
                </div>
                <div className={styles.sectionCenter}>
                  <h2 id="disciplines-heading" className="display-heading">
                    Disciplines.
                    <span className="heading-count">
                      ({DISCIPLINES.length})
                    </span>
                  </h2>
                </div>
                <div className={styles.sectionRight}>
                  Backend engineering is my deepest technical strength, paired
                  directly with graphic and brand design.
                </div>
              </div>

              <DisciplinesAccordion />

              <div style={{ marginTop: "2rem" }}>
                <MetalButton to="/contact" intent="primary" trailing="dot">
                  Discuss a project
                </MetalButton>
              </div>
            </GlassPanel>
          </section>
        </Reveal>

        {/* 3. STACK STRIP */}
        <section id="tools" aria-labelledby="stack-heading">
          <Reveal>
            <div
              className={styles.sectionHeader}
              style={{ marginBottom: "1.5rem" }}
            >
              <div className={styles.sectionLeft}>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true">
                    +
                  </span>
                  Core stack
                </span>
              </div>
              <div className={styles.sectionCenter}>
                <h2 id="stack-heading" className="display-heading">
                  Tools.
                  <span className="heading-count">({TECH_STACK.length})</span>
                </h2>
              </div>
              <div className={styles.sectionRight}>
                Fluent in TypeScript, JavaScript, and Java. Daily work spans
                NestJS, Node/Express, React, and Adobe Creative Suite.
              </div>
            </div>
          </Reveal>

          <StackStrip />
        </section>

        {/* 4. SELECTED WORK (STACKING CARDS) */}
        <section id="work" aria-labelledby="selected-work-heading">
          <Reveal>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionLeft}>
                <span className="index-marker">(01)</span>
                <span className="eyebrow">Dual track</span>
              </div>
              <div className={styles.sectionCenter}>
                <h2 id="selected-work-heading" className="display-heading">
                  Projects.
                  <span className="heading-count">({PROJECTS.length})</span>
                </h2>
              </div>
              <div className={styles.sectionRight}>
                Brand identities and visual systems alongside modular backend
                services and full-stack builds.
              </div>
            </div>
          </Reveal>

          <StackCardDeck />
        </section>

        {/* 5. EXPERIENCE TIMELINE (Scroll-drawn spine + milestone ignition) */}
        <section id="experience" aria-labelledby="experience-heading">
          <Reveal>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionLeft}>
                <span className="index-marker">(02)</span>
                <span className="eyebrow">Chronology</span>
              </div>
              <div className={styles.sectionCenter}>
                <h2 id="experience-heading" className="display-heading">
                  Experience.
                  <span className="heading-count">
                    ({TIMELINE_ENTRIES.length})
                  </span>
                </h2>
              </div>
              <div className={styles.sectionRight}>
                Design practice, engineering milestones, and education across
                Monrovia and Kigali.
              </div>
            </div>
          </Reveal>

          <ExperienceTimeline />
        </section>

        {/* 6. CLOSING CONTACT CTA */}
        <Reveal direction="scale" distance={16}>
          <section id="contact" aria-labelledby="contact-cta-heading">
            <GlassPanel
              innerRef={ctaRef}
              elevation="elevated"
              scrim
              className={styles.ctaBox}
            >
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true">
                    +
                  </span>
                  Next build
                </span>
                <h2
                  id="contact-cta-heading"
                  className="display-heading"
                  style={{ marginTop: "0.75rem" }}
                >
                  Let's <MetalAccentText>build.</MetalAccentText>
                </h2>
                <p className={styles.ctaLead}>
                  Need a NestJS or Java backend built cleanly, a visual identity
                  with structure behind it, or both from one desk? Send a short
                  brief.
                </p>
              </div>

              <div className={styles.ctaActions}>
                <MetalButton
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  intent="primary"
                  trailing="arrow"
                  neighborRefs={[ctaRef]}
                >
                  {SITE_CONFIG.contact.email}
                </MetalButton>
                <MetalButton
                  href={SITE_CONFIG.contact.behance}
                  intent="secondary"
                  trailing="arrow"
                  neighborRefs={[ctaRef]}
                >
                  Behance Portfolio
                </MetalButton>
              </div>
            </GlassPanel>
          </section>
        </Reveal>
      </div>
    </Layout>
  );
};