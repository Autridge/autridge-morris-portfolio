import React, { useRef } from 'react';
import { ABOUT_COPY, HOW_I_WORK, SITE_CONFIG } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { GlassPanel } from '../components/GlassPanel';
import { Layout } from '../components/Layout';
import { MetalButton } from '../components/MetalButton';
import { RegistrationMarks } from '../components/RegistrationMarks';

export const AboutPage: React.FC = () => {
  usePageMeta(`About — ${SITE_CONFIG.fullName}`, ABOUT_COPY.lead);
  const panelRef = useRef<HTMLDivElement | null>(null);

  return (
    <Layout backdropGlyphs={['A', 'B']}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '2.5rem' }}>
        <GlassPanel innerRef={panelRef} elevation="elevated" scrim style={{ padding: 'clamp(1.5rem, 4vw, 3.25rem)' }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true">
              +
            </span>
            About
          </span>
          <h1 className="display-heading" style={{ marginTop: '0.65rem' }}>
            {ABOUT_COPY.headline}
          </h1>
          <p style={{ fontSize: '1.12rem', color: 'var(--ink-primary)', maxWidth: '60ch', marginTop: '1.25rem' }}>
            {ABOUT_COPY.lead}
          </p>

          <RegistrationMarks count={4} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem', maxWidth: '64ch', color: 'var(--ink-secondary)' }}>
            {ABOUT_COPY.paragraphs.map((p, idx) => (
              <p key={idx} style={{ margin: 0 }}>
                {p}
              </p>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}>
            <MetalButton to="/work" intent="primary" trailing="arrow" neighborRefs={[panelRef]}>
              View projects
            </MetalButton>
            <MetalButton href={SITE_CONFIG.contact.behance} intent="secondary" trailing="arrow" neighborRefs={[panelRef]}>
              Behance profile
            </MetalButton>
          </div>
        </GlassPanel>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          {HOW_I_WORK.map((item) => (
            <GlassPanel key={item.index} elevation="subtle" scrim style={{ padding: '1.35rem' }}>
              <span className="index-marker">({item.index})</span>
              <h2 style={{ margin: '0.4rem 0 0.5rem', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                {item.title}
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>{item.body}</p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </Layout>
  );
};
