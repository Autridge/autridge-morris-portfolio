import React, { useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { GlassPanel } from '../components/GlassPanel';
import { Layout } from '../components/Layout';
import { MetalButton } from '../components/MetalButton';
import { MetalStatusBadge } from '../components/MetalSurface';
import styles from './ContactPage.module.css';

export const ContactPage: React.FC = () => {
  usePageMeta(`Contact — ${SITE_CONFIG.fullName}`, 'Get in touch with Autridge B. Morris for backend engineering or brand design.');
  const formPanelRef = useRef<HTMLDivElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Both (Design + Engineering)');
  const [brief, setBrief] = useState('');
  const [status, setStatus] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry · ${track}] from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTrack: ${track}\n\nBrief:\n${brief}`);
    window.location.href = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email client with the inquiry pre-filled.');
  };

  return (
    <Layout backdropGlyphs={['@', '+']}>
      <div className="container">
        <div style={{ marginBottom: '1.75rem' }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true">
              +
            </span>
            Direct line
          </span>
          <h1 className="display-heading" style={{ marginTop: '0.6rem' }}>
            Contact.
          </h1>
        </div>

        <div className={styles.grid}>
          <GlassPanel elevation="base" scrim className={styles.panel}>
            <div>
              <MetalStatusBadge>{SITE_CONFIG.availability.badge}</MetalStatusBadge>
            </div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
              {SITE_CONFIG.availability.statusTitle}
            </h2>
            <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
              {SITE_CONFIG.availability.statusDetail}
            </p>
            <hr className="hairline" />
            <ul className={styles.linkList}>
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                  Email: {SITE_CONFIG.contact.email} &nearr;
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.contact.behance} target="_blank" rel="noreferrer noopener">
                  Behance: behance.net/autridgemorris &nearr;
                </a>
              </li>
              <li>
                <span className="index-marker">GitHub: {SITE_CONFIG.contact.github}</span>
              </li>
              <li>
                <span className="index-marker">LinkedIn: {SITE_CONFIG.contact.linkedin}</span>
              </li>
            </ul>
          </GlassPanel>

          <GlassPanel innerRef={formPanelRef} elevation="elevated" scrim className={styles.panel}>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
              Send a short brief
            </h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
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
                  required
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
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className={styles.input}
                >
                  <option>Backend / API Engineering (NestJS, Node, Java)</option>
                  <option>Graphic &amp; Brand Identity</option>
                  <option>Both (Design + Engineering)</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-brief" className={styles.label}>
                  Project summary
                </label>
                <textarea
                  id="contact-brief"
                  required
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className={styles.textarea}
                  placeholder="Scope, timeline, and what problem we are solving."
                />
              </div>

              <div>
                <MetalButton type="submit" intent="primary" trailing="arrow" neighborRefs={[formPanelRef]}>
                  Compose inquiry email
                </MetalButton>
              </div>

              {status && (
                <p role="status" style={{ margin: 0, fontSize: '0.86rem', color: 'var(--accent-primary)' }}>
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
