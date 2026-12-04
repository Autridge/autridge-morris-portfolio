import React from "react";
import { SITE_CONFIG, TECH_STACK, TIMELINE_ENTRIES } from "../data/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { Layout } from "../components/Layout";
import { RegistrationMarks } from "../components/RegistrationMarks";
import { StackStrip } from "../components/StackStrip";

export const ExperiencePage: React.FC = () => {
  usePageMeta(
    `Experience — ${SITE_CONFIG.fullName}`,
    "Chronological engineering, graphic design, and academic timeline of Autridge B. Morris.",
  );

  return (
    <Layout backdropGlyphs={["CV", "26"]}>
      <div
        className="container"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2.5rem",
          paddingBottom: "2.5rem",
        }}
      >
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true">
              +
            </span>
            Curriculum Vitae
          </span>
          <h1 className="display-heading" style={{ marginTop: "0.6rem" }}>
            Experience.
            <span className="heading-count">({TIMELINE_ENTRIES.length})</span>
          </h1>
        </div>

        <RegistrationMarks count={4} />

        <ExperienceTimeline />

        <section aria-labelledby="exp-stack-heading">
          <h2
            id="exp-stack-heading"
            className="display-heading"
            style={{ fontSize: "var(--text-h2)", marginBottom: "1.25rem" }}
          >
            Stack &amp; Craft.
            <span className="heading-count">({TECH_STACK.length})</span>
          </h2>
          <StackStrip />
        </section>
      </div>
    </Layout>
  );
};
