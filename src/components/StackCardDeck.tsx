import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../lib/motion';
import { PROJECTS, type ProjectItem, type Track } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GlassPanel } from './GlassPanel';
import { MetalButton } from './MetalButton';
import { MetalSurface } from './MetalSurface';
import styles from './StackCardDeck.module.css';

type FilterTrack = 'All' | Track;

const StackCardItem: React.FC<{ project: ProjectItem; index: number; total: number }> = ({
  project,
  index,
  total,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [isPinned, setIsPinned] = useState(false);

  // Fallback scale detection when CSS animation-timeline: view() is unsupported
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (window.CSS?.supports?.('animation-timeline: view()')) return;
    if (!('IntersectionObserver' in window) || !sentinelRef.current) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsPinned(!entry.isIntersecting && entry.boundingClientRect.top < 140);
      },
      { threshold: 0 }
    );
    obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [reducedMotion]);

  const minScale = Math.max(0.9, 1 - (total - 1 - index) * 0.018);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" style={{ height: 1, marginBottom: -1 }} />
      <div
        className={`${styles.cardWrapper} stack-card-css-scale ${isPinned ? styles.cardPinned : ''}`}
        style={
          {
            '--i': index,
            '--stack-min-scale': minScale,
          } as React.CSSProperties
        }
      >
        <GlassPanel innerRef={cardRef} as="article" elevation="opaque-stack" className={styles.card}>
          <div>
            <div className={styles.metaRow}>
              <span className="index-marker">({project.index})</span>
              <span className={styles.trackPill}>{project.track}</span>
              <span className="index-marker">{project.year}</span>
              {project.rightsStatus !== 'Verified' && (
                <span className={styles.rightsFlag}>{project.rightsStatus}</span>
              )}
            </div>

            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.cardDesc}>{project.shortDescription}</p>

            <div className={styles.toolRow} aria-label="Tools and stack">
              {project.tools.map((tool) => (
                <span key={tool} className={styles.toolPill}>
                  {tool}
                </span>
              ))}
            </div>

            <MetalButton
              to={`/work/${project.slug}`}
              intent="primary"
              trailing="arrow"
              neighborRefs={[cardRef]}
            >
              Read case study
            </MetalButton>
          </div>

          <div
            className={styles.visualStage}
            style={{
              background: `linear-gradient(135deg, ${project.accentGradient[0]}, ${project.accentGradient[1]})`,
            }}
          >
            <div className={styles.visualHeader}>
              <span>{project.track === 'Graphics' ? 'VISUAL FRAME' : 'ARCHITECTURE'}</span>
              <span>+ {project.index}</span>
            </div>

            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={`${project.title} preview`}
                loading="lazy"
                className={styles.visualImg}
              />
            ) : project.programming ? (
              <pre className={styles.visualCode}>
                <code>
                  {project.programming.endpoints.length > 0
                    ? project.programming.endpoints
                        .slice(0, 3)
                        .map((ep) => `${ep.method.padEnd(6)} ${ep.path}`)
                        .join('\n')
                    : project.programming.codeSnippet.code
                        .split('\n')
                        .slice(0, 6)
                        .join('\n')}
                </code>
              </pre>
            ) : (
              <div className={styles.visualArtLabel}>
                <strong>{project.title}</strong>
                <div style={{ marginTop: 4, opacity: 0.85 }}>
                  Drop exported Behance imagery into <code>/public/behance/</code> to bleed crisp artwork through this frame.
                </div>
              </div>
            )}
          </div>
        </GlassPanel>
      </div>
    </>
  );
};

export const StackCardDeck: React.FC = () => {
  const [filter, setFilter] = useState<FilterTrack>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.track === filter)),
    [filter]
  );

  return (
    <div>
      <div className={styles.filterBar} role="group" aria-label="Filter projects by track">
        {(['All', 'Programming', 'Graphics'] as FilterTrack[]).map((option) => {
          const active = filter === option;
          const btn = (
            <button
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={active}
              className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
            >
              <span>
                {option} (
                {option === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.track === option).length}
                )
              </span>
            </button>
          );

          return active ? (
            <MetalSurface key={option} variant="button" strength={0.85}>
              {btn}
            </MetalSurface>
          ) : (
            <React.Fragment key={option}>{btn}</React.Fragment>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          className={styles.deck}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
        >
          {filtered.map((project, index) => (
            <StackCardItem
              key={project.slug}
              project={project}
              index={index}
              total={filtered.length}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
