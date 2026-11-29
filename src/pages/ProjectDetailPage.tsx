import React from 'react';
import { useParams } from 'react-router-dom';
import { PROJECTS, SITE_CONFIG } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { CaseStudy } from '../components/CaseStudy';
import { GlassPanel } from '../components/GlassPanel';
import { Layout } from '../components/Layout';
import { MetalButton } from '../components/MetalButton';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  usePageMeta(
    project ? `${project.title} — ${SITE_CONFIG.fullName}` : `Project Not Found — ${SITE_CONFIG.fullName}`,
    project ? project.hook : 'Requested case study could not be found.'
  );

  if (!project) {
    return (
      <Layout>
        <div className="container" style={{ paddingBlock: '3rem' }}>
          <GlassPanel elevation="elevated" scrim style={{ padding: '2.5rem' }}>
            <h1 className="display-heading">Not found.</h1>
            <p style={{ color: 'var(--ink-secondary)', marginBlock: '1rem 1.75rem' }}>
              That project slug does not exist in <code>src/data/content.ts</code>.
            </p>
            <MetalButton to="/work" intent="primary" trailing="arrow">
              Back to Work
            </MetalButton>
          </GlassPanel>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      backdropArtwork={project.coverImage}
      backdropColors={project.accentGradient}
      backdropGlyphs={[project.index, project.track === 'Graphics' ? 'GD' : 'API']}
    >
      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <CaseStudy project={project} />
      </div>
    </Layout>
  );
};
