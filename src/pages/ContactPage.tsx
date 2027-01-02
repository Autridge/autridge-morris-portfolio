import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../data/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { GlassPanel } from "../components/GlassPanel";
import { Layout } from "../components/Layout";
import { MetalButton } from "../components/MetalButton";
import { MetalStatusBadge } from "../components/MetalSurface";
import styles from "./ContactPage.module.css";

export const ContactPage: React.FC = () => {
  usePageMeta(
    `Contact — ${SITE_CONFIG.fullName}`,
    "Get in touch with Autridge B. Morris for backend engineering or brand design.",
  );
  const formPanelRef = useRef<HTMLDivElement | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState("Both (Engineering + Design)");
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${SITE_CONFIG.contact.formSubmitToken}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            track,
            brief: brief.trim(),
            _subject: `[Portfolio Inquiry · ${track}] from ${name.trim()}`,
          }),
        },
      );
      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      if (
        !response.ok ||
        result.success === false ||
        result.success === "false"
      ) {
        if (result.message?.toLowerCase().includes("activat")) {
          setStatus(
            "Check your inbox for FormSubmit's activation email, then confirm your address.",
          );
          return;
        }
        throw new Error(result.message || "Form submission failed.");
      }

      setStatus(
        "Your brief was submitted. If this is your first submission, check your inbox for FormSubmit's activation email.",
      );
      setName("");
      setEmail("");
      setTrack("Both (Engineering + Design)");
      setBrief("");
    } catch {
      setStatus(
        `We couldn't send your brief. Please try again or email ${SITE_CONFIG.contact.email}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout backdropGlyphs={["@", "+"]} showNavigation={false}>
      <div className="container">
        <div className={styles.pageHeader}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true">
                +
              </span>
              Direct line
            </span>
            <h1 className="display-heading" style={{ marginTop: "0.6rem" }}>
              Contact.
            </h1>
          </div>
          <Link to="/" className={styles.closeButton}>
            Close
          </Link>
        </div>

        <div className={styles.grid}>
          <GlassPanel elevation="base" scrim className={styles.panel}>
            <div>
              <MetalStatusBadge>
                {SITE_CONFIG.availability.badge}
              </MetalStatusBadge>
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
              }}
            >
              {SITE_CONFIG.availability.statusTitle}
            </h2>
            <p style={{ margin: 0, color: "var(--ink-secondary)" }}>
              {SITE_CONFIG.availability.statusDetail}
            </p>
            <hr className="hairline" />
            <ul className={styles.linkList}>
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                  Email: {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.behance}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Behance: behance.net/autridgemorris
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </GlassPanel>

          <GlassPanel
            innerRef={formPanelRef}
            elevation="elevated"
            scrim
            className={styles.panel}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontSize: "1.4rem",
              }}
            >
              Send a short brief
            </h2>
            <form
              className={styles.form}
              onSubmit={handleSubmit}
              aria-busy={isSubmitting}
            >
              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.input}
                  placeholder="Alex Rivera"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                  placeholder="alex@company.com"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-track" className={styles.label}>
                  Engagement track
                </label>
                <select
                  id="contact-track"
                  name="track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className={styles.input}
                >
                  <option>
                    Backend / API Engineering (NestJS, Node, Java)
                  </option>
                  <option>Graphic &amp; Brand Identity</option>
                  <option>Both (Engineering + Design)</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-brief" className={styles.label}>
                  Project summary
                </label>
                <textarea
                  id="contact-brief"
                  name="brief"
                  required
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className={styles.textarea}
                  placeholder="Scope, timeline, and what problem we are solving."
                />
              </div>

              <div>
                <MetalButton
                  type="submit"
                  intent="primary"
                  trailing="arrow"
                  neighborRefs={[formPanelRef]}
                >
                  {isSubmitting ? "Sending brief…" : "Send short brief"}
                </MetalButton>
              </div>

              {status && (
                <p className={styles.status} role="status">
                  {status}
                </p>
              )}
            </form>
          </GlassPanel>
        </div>
      </div>
    </Layout>
  );
};
