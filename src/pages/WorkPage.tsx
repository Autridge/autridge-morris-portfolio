import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, SITE_CONFIG, type Track } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE_OUT_EXPO } from '../lib/motion';
import { GlassPanel } from '../components/GlassPanel';
import { Layout } from '../components/Layout';
import { MetalButton } from '../components/MetalButton';
import { MetalSurface } from '../components/MetalSurface';
import { RegistrationMarks } from '../components/RegistrationMarks';
import { Reveal } from '../components/Reveal';
import styles from './WorkPage.module.css';

type Filter = 'All' | Track;

export const WorkPage: React.FC = () => {
  usePageMeta(`Work — ${SITE_CONFIG.fullName}`, 'Programming and Graphics projects by Autridge B. Morris.');
  const [filter, setFilter] = useState<Filter>('All');

  const items = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.track === filter)),
    [filter]
  );

  return (
    <Layout backdropGlyphs={['01', '06']}>
      <div className={`container ${styles.wrap}`}>
        <div className={styles.header}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true">
                +
              </span>
              Dual-track archive
            </span>
            <h1 className="display-heading" style={{ marginTop: '0.6rem' }}>
              Work.<span className="heading-count">({items.length})</span>
            </h1>
          </div>

          <div className={styles.filterRow} role="group" aria-label="Filter archive by track">
            {(['All', 'Programming', 'Graphics'] as Filter[]).map((track) => {
              const active = filter === track;
              const btn = (
                <button
                  type="button"
                  onClick={() => setFilter(track)}
                  aria-pressed={active}
                  className={`${styles.filterBtn} ${active ? styles.filterActive : ''}`}
                >
                  <span>{track}</span>
                </button>
              );
              return active ? (
                <MetalSurface key={track} variant="button" strength={0.85}>
                  {btn}
                </MetalSurface>
              ) : (
                <React.Fragment key={track}>{btn}</React.Fragment>
              );
            })}
          </div>
        </div>

        <RegistrationMarks count={4} />

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className={styles.grid}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
          >
            {items.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 55} direction="up" distance={18}>
                <GlassPanel as="article" elevation="base" scrim className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className="index-marker">
                      ({project.index}) · {project.track}
                    </span>
                    {project.year.toLowerCase() !== 'unlisted' && <span className="index-marker">{project.year}</span>}
                  </div>

                  <div className="glass-art-frame">
                    <div className="glass-art-frame__media">
                      {project.coverImage ? (
                        <img src={project.coverImage} alt={project.title} loading="lazy" />
                      ) : (
                        <div
                          className={styles.preview}
                          style={{
                            background: `linear-gradient(135deg, ${project.accentGradient[0]}, ${project.accentGradient[1]})`,
                          }}
                        >
                          <span className="index-marker" style={{ color: 'rgba(255,255,255,0.82)' }}>
                            {project.tags.join(' / ')}
                          </span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', opacity: 0.88 }}>
                            {project.rightsStatus !== 'Verified' ? project.rightsStatus : 'CASE STUDY'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <h2 className={styles.title}>{project.title}</h2>
                  <p className={styles.desc}>{project.shortDescription}</p>

                  <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <MetalButton to={`/work/${project.slug}`} intent="secondary" trailing="arrow">
                      Open case study
                    </MetalButton>
                  </div>
                </GlassPanel>
              </Reveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Layout>
  );
};
