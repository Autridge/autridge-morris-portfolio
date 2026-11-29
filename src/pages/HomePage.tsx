import React, { useRef } from "react";
import { motion } from "motion/react";
import {
  DISCIPLINES,
  HOW_I_WORK,
  PROJECTS,
  SITE_CONFIG,
  TECH_STACK,
  TIMELINE_ENTRIES,
} from "../data/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { EASE_OUT_EXPO } from "../lib/motion";
import { DisciplinesAccordion } from "../components/DisciplinesAccordion";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { GlassPanel } from "../components/GlassPanel";
import { Layout } from "../components/Layout";
import { MetalButton } from "../components/MetalButton";
import { MetalAccentText, MetalStatusBadge } from "../components/MetalSurface";
import { ParallaxLayer } from "../components/ParallaxLayer";
import { RegistrationMarks } from "../components/RegistrationMarks";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import { StackCardDeck } from "../components/StackCardDeck";
import { StackStrip } from "../components/StackStrip";
import styles from "./HomePage.module.css";

export const HomePage: React.FC = () => {
  usePageMeta(
    `${SITE_CONFIG.fullName} — ${SITE_CONFIG.roleLine}`,
    `${SITE_CONFIG.tagline} NestJS, Node.js, Java, TypeScript, and brand identity systems.`,
  );

  const heroRef = useRef<HTMLDivElement | null>(null);
  const nowCardRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  return (
    <Layout backdropGlyphs={["A", "M"]}>
      <div className={`container ${styles.sections}`}>
        {/* 1. HERO (Choreographed subtle entrance) */}
        <section aria-label="Introduction">
          <GlassPanel
            innerRef={heroRef}
            elevation="elevated"
            scrim
            className={styles.heroFrame}
          >
            <div className={styles.heroTopRow}>
              <div className={styles.wordmarkBlock}>
                <motion.span
                  className="eyebrow"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    ease: EASE_OUT_EXPO,
                    delay: 0.02,
                  }}
                >
                  <span className="eyebrow-dot" aria-hidden="true">
                    +
                  </span>
                  {SITE_CONFIG.roleLine}
                </motion.span>

                <motion.h1
                  className={styles.giantWordmark}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.72,
                    ease: EASE_OUT_EXPO,
                    delay: 0.08,
                  }}
                >
                  <span className={styles.wordmarkLine}>
                    {SITE_CONFIG.wordmark}
                  </span>
                  <span className={styles.wordmarkLine}>
                    <MetalAccentText>
                      {SITE_CONFIG.wordmarkSuffix}
                    </MetalAccentText>
                  </span>
                </motion.h1>

                <motion.span
                  className={styles.wordmarkSub}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    ease: EASE_OUT_EXPO,
                    delay: 0.16,
                  }}
                >
                  Design Systems &times; Backend Engineering
                </motion.span>
              </div>

              <motion.ul
                className={styles.heroDisciplines}
                aria-label="Core disciplines"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.65,
                  ease: EASE_OUT_EXPO,
                  delay: 0.18,
                }}
              >
                <li>Graphic &amp; Brand Identity</li>
                <li>NestJS &amp; Node.js APIs</li>
                <li>Java Backend Systems</li>
                <li>TypeScript &amp; React UI</li>
              </motion.ul>
            </div>

            <ParallaxLayer offset={14}>
              <RegistrationMarks count={4} />
            </ParallaxLayer>

            <div className={styles.heroBottomRow}>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.68,
                  ease: EASE_OUT_EXPO,
                  delay: 0.24,
                }}
              >
                <p className={styles.valueProp}>{SITE_CONFIG.tagline}</p>
                <p className={styles.subcopy}>{SITE_CONFIG.heroSubcopy}</p>
                <div className={styles.heroActions}>
                  <MetalButton
                    to="/work"
                    intent="primary"
                    trailing="arrow"
                    neighborRefs={[heroRef]}
                  >
                    Explore selected work
                  </MetalButton>
                  <MetalButton
                    to="/contact"
                    intent="secondary"
                    trailing="dot"
                    neighborRefs={[heroRef]}
                  >
                    Start a conversation
                  </MetalButton>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.975 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.72,
                  ease: EASE_OUT_EXPO,
                  delay: 0.32,
                }}
              >
                <GlassPanel
                  innerRef={nowCardRef}
                  as="aside"
                  elevation="elevated"
                  className={styles.nowCard}
                  aria-label="Current availability"
                >
                  <div className={styles.nowTop}>
                    <MetalStatusBadge neighborRefs={[nowCardRef]}>
                      {SITE_CONFIG.availability.badge}
                    </MetalStatusBadge>
                    <span className="index-marker">
                      {SITE_CONFIG.availability.nowLabel}
                    </span>
                  </div>
                  <p className={styles.nowTitle}>
                    {SITE_CONFIG.availability.statusTitle}
                  </p>
                  <p className={styles.nowDetail}>
                    {SITE_CONFIG.availability.statusDetail}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 4,
                    }}
                  >
                    <span className="index-marker">
                      {SITE_CONFIG.availability.location}
                    </span>
                  </div>
                </GlassPanel>
              </motion.div>
            </div>
          </GlassPanel>
        </section>

        {/* 2. HOW I WORK BRIDGE STRIP (Staggered subtle reveal) */}
        <section aria-labelledby="how-i-work-heading">
          <Reveal distance={14}>
            <div className="ruler-strip" style={{ marginBottom: "1.15rem" }}>
              <span id="how-i-work-heading">
                HOW I WORK // GRAPHIC DESIGN &times; BACKEND ARCHITECTURE
              </span>
              <span>DUAL-TRACK PRACTICE</span>
            </div>
          </Reveal>
          <RevealGroup staggerMs={80} className={styles.bridgeGrid}>
            {HOW_I_WORK.map((item, idx) => (
              <RevealItem
                key={item.index}
                index={idx}
                direction="up"
                distance={18}
              >
                <GlassPanel
                  elevation="subtle"
                  scrim
                  className={styles.bridgeCard}
                  style={{ height: "100%" }}
                >
                  <span className="index-marker">({item.index})</span>
                  <h2 className={styles.bridgeTitle}>{item.title}</h2>
                  <p className={styles.bridgeBody}>{item.body}</p>
                </GlassPanel>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        {/* 3. DISCIPLINES ACCORDION */}
        <Reveal>
          <section aria-labelledby="disciplines-heading">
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

        {/* 4. STACK STRIP */}
        <section aria-labelledby="stack-heading">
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

        {/* 5. SELECTED WORK (STACKING CARDS) */}
        <section aria-labelledby="selected-work-heading">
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

        {/* 6. EXPERIENCE TIMELINE (Scroll-drawn spine + milestone ignition) */}
        <section aria-labelledby="experience-heading">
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

        {/* 7. CLOSING CONTACT CTA */}
        <Reveal direction="scale" distance={16}>
          <section aria-labelledby="contact-cta-heading">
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
                  Let&apos;s <MetalAccentText>build.</MetalAccentText>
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
