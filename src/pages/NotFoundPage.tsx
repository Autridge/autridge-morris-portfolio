import React from 'react';
import { SITE_CONFIG } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { GlassPanel } from '../components/GlassPanel';
import { Layout } from '../components/Layout';
import { MetalButton } from '../components/MetalButton';

export const NotFoundPage: React.FC = () => {
  usePageMeta(`404 — ${SITE_CONFIG.fullName}`, 'Page not found.');
  return (
    <Layout backdropGlyphs={['4', '04']}>
      <div className="container" style={{ paddingBlock: '3rem' }}>
        <GlassPanel elevation="elevated" scrim style={{ padding: 'clamp(1.75rem, 4vw, 3.25rem)' }}>
          <span className="index-marker">404 // ROUTE NOT FOUND</span>
          <h1 className="display-heading" style={{ marginTop: '0.75rem' }}>
            Wrong turn.
          </h1>
          <p style={{ color: 'var(--ink-secondary)', marginBlock: '1rem 1.75rem', maxWidth: '46ch' }}>
            The page you requested does not exist. Jump back to the main portfolio or open the Work archive.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <MetalButton to="/" intent="primary" trailing="arrow">
              Go Home
            </MetalButton>
            <MetalButton to="/work" intent="secondary" trailing="none">
              View Work
            </MetalButton>
          </div>
        </GlassPanel>
      </div>
    </Layout>
  );
};
