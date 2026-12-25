import React, { useRef } from 'react';
import type { ProjectItem } from '../data/content';
import { GlassPanel } from './GlassPanel';
import { MetalButton } from './MetalButton';
import { RegistrationMarks } from './RegistrationMarks';
import { Reveal } from './Reveal';
import styles from './CaseStudy.module.css';

export interface CaseStudyProps {
  project: ProjectItem;
}

export const CaseStudy: React.FC<CaseStudyProps> = ({ project }) => {
  const headerRef = useRef<HTMLDivElement | null>(null);

  return (
    <article className={styles.wrap}>
      <GlassPanel innerRef={headerRef} elevation="elevated" scrim className={styles.heroHeader}>
        <div className={styles.metaStrip}>
          <span className="index-marker">({project.index})</span>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true">
              +
            </span>
            {project.track} Track
          </span>
          <span className="index-marker">{project.year}</span>
          {project.rightsStatus !== 'Verified' && (
            <span className="index-marker" style={{ color: 'var(--accent-warm)' }}>
              {project.rightsStatus}
            </span>
          )}
        </div>

        <h1 className="display-heading">{project.title}.</h1>
        <p className={styles.hook}>{project.hook}</p>

        <div className={styles.actionRow}>
          {project.externalUrl && (
            <MetalButton href={project.externalUrl} intent="primary" trailing="arrow" neighborRefs={[headerRef]}>
              View on Behance
            </MetalButton>
          )}
          {project.externalLinks?.map((link) => (
            <MetalButton key={link.url} href={link.url} intent="primary" trailing="arrow" neighborRefs={[headerRef]}>
              {link.label}
            </MetalButton>
          ))}
          {project.repoUrl && !project.repoUrl.startsWith('[') && (
            <MetalButton href={project.repoUrl} intent="primary" trailing="arrow" neighborRefs={[headerRef]}>
              View Repository
            </MetalButton>
          )}
          {project.liveUrl && !project.liveUrl.startsWith('[') && (
            <MetalButton href={project.liveUrl} intent="secondary" trailing="arrow" neighborRefs={[headerRef]}>
              Live Demo
            </MetalButton>
          )}
          <MetalButton to="/work" intent="secondary" trailing="none">
            All projects
          </MetalButton>
        </div>

        <RegistrationMarks count={4} />
      </GlassPanel>

      {/* ==================== GRAPHICS CASE STUDY (ND1 TEMPLATE) ==================== */}
      {project.graphics && (
        <>
          <Reveal>
            <section className={styles.sectionGrid} aria-labelledby="cs-brief">
              <div className={styles.gutterCol}>
                <span className="index-marker">01 / BRIEF &amp; CONCEPT</span>
                <span className="eyebrow">ND1 Structure</span>
              </div>
              <div className={styles.bodyCol}>
                <GlassPanel elevation="base" scrim className={styles.blockCard}>
                  <h2 id="cs-brief" className={styles.blockTitle}>
                    Brief
                  </h2>
                  <p className={styles.prose}>{project.graphics.brief}</p>
                  <hr className="hairline" style={{ marginBlock: '1.25rem' }} />
                  <h3 className={styles.blockTitle} style={{ fontSize: '1.15rem' }}>
                    Visual Concept
                  </h3>
                  <p className={styles.prose}>{project.graphics.concept}</p>
                </GlassPanel>
              </div>
            </section>
          </Reveal>

          <Reveal delayMs={60}>
            <section className={styles.sectionGrid} aria-labelledby="cs-system">
              <div className={styles.gutterCol}>
                <span className="index-marker">02 / VISUAL SYSTEM</span>
                <span className="eyebrow">Palette &amp; Type</span>
              </div>
              <div className={styles.bodyCol} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h2 id="cs-system" className="sr-only">
                  Palette and Typography System
                </h2>

                <div className={styles.paletteGrid}>
                  {project.graphics.palette.map((swatch) => (
                    <GlassPanel key={swatch.hex + swatch.name} elevation="subtle" className={styles.swatchCard}>
                      <div className={styles.swatchChip} style={{ backgroundColor: swatch.hex }} />
                      <div className={styles.swatchHex}>{swatch.hex}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{swatch.name}</div>
                      <div className={styles.swatchRole}>{swatch.role}</div>
                    </GlassPanel>
                  ))}
                </div>

                <GlassPanel elevation="base" scrim className={styles.blockCard}>
                  <div className="ruler-strip">
                    <span>DISPLAY: {project.graphics.typeSpecimen.displayFont}</span>
                    <span>BODY: {project.graphics.typeSpecimen.bodyFont}</span>
                  </div>
                  <p className={styles.specimenLine}>{project.graphics.typeSpecimen.sampleLine}</p>
                  <p className={styles.prose}>{project.graphics.typeSpecimen.note}</p>
                </GlassPanel>
              </div>
            </section>
          </Reveal>

          <Reveal delayMs={90}>
            <section className={styles.sectionGrid} aria-labelledby="cs-deliverables">
              <div className={styles.gutterCol}>
                <span className="index-marker">03 / DELIVERABLES</span>
                <span className="eyebrow">Crisp Glass Frames</span>
              </div>
              <div className={styles.bodyCol}>
                <h2 id="cs-deliverables" className="sr-only">
                  Deliverables
                </h2>
                <div className={styles.deliverablesGrid}>
                  {project.graphics.deliverables.map((frame) => (
                    <figure key={frame.id} style={{ margin: 0 }}>
                      <div className="glass-art-frame">
                        <div className="glass-art-frame__media">
                          {frame.imageSrc ? (
                            <img src={frame.imageSrc} alt={frame.caption} loading="lazy" />
                          ) : (
                            <div
                              className={styles.placeholderArt}
                              style={{
                                background: `linear-gradient(135deg, ${project.accentGradient[0]}, ${project.accentGradient[1]})`,
                              }}
                            >
                              <div className="index-marker" style={{ color: 'rgba(255,255,255,0.8)' }}>
                                {frame.kind.toUpperCase()} · {frame.aspect}
                              </div>
                              <div>
                                <strong>[PLACEHOLDER ARTWORK]</strong>
                                <p style={{ margin: '0.4rem 0 0', fontSize: '0.84rem', opacity: 0.9 }}>
                                  {frame.placeholderNote}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <figcaption className={styles.frameCaption}>{frame.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal delayMs={120}>
            <section className={styles.sectionGrid} aria-labelledby="cs-outcome">
              <div className={styles.gutterCol}>
                <span className="index-marker">04 / PROCESS &amp; OUTCOME</span>
                <span className="eyebrow">Credits</span>
              </div>
              <div className={styles.bodyCol}>
                <GlassPanel elevation="base" scrim className={styles.blockCard}>
                  <h2 id="cs-outcome" className={styles.blockTitle}>
                    Process &amp; Outcome
                  </h2>
                  <p className={styles.prose}>{project.graphics.process}</p>
                  <p className={styles.prose} style={{ marginTop: '0.9rem' }}>
                    {project.graphics.outcome}
                  </p>
                  <hr className="hairline" style={{ marginBlock: '1.25rem' }} />
                  {project.graphics.credits.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--ink-muted)', fontSize: '0.86rem' }}>
                      {project.graphics.credits.map((credit) => (
                        <li key={credit}>{credit}</li>
                      ))}
                    </ul>
                  )}
                </GlassPanel>
              </div>
            </section>
          </Reveal>
        </>
      )}

      {/* ==================== PROGRAMMING CASE STUDY ==================== */}
      {project.programming && (
        <>
          <Reveal>
            <section className={styles.sectionGrid} aria-labelledby="cs-problem">
              <div className={styles.gutterCol}>
                <span className="index-marker">01 / PROBLEM</span>
                <span className="eyebrow">Context</span>
              </div>
              <div className={styles.bodyCol}>
                <GlassPanel elevation="base" scrim className={styles.blockCard}>
                  <h2 id="cs-problem" className={styles.blockTitle}>
                    Engineering Problem
                  </h2>
                  <p className={styles.prose}>{project.programming.problem}</p>
                </GlassPanel>
              </div>
            </section>
          </Reveal>

          <Reveal delayMs={60}>
            <section className={styles.sectionGrid} aria-labelledby="cs-arch">
              <div className={styles.gutterCol}>
                <span className="index-marker">02 / ARCHITECTURE</span>
                <span className="eyebrow">Module Graph</span>
              </div>
              <div className={styles.bodyCol} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <GlassPanel elevation="base" scrim className={styles.blockCard}>
                  <h2 id="cs-arch" className={styles.blockTitle}>
                    Service &amp; Module Topology
                  </h2>
                  <p className={styles.prose} style={{ marginBottom: '1.25rem' }}>
                    {project.programming.architecture}
                  </p>
                  <div className={styles.moduleGrid}>
                    {project.programming.moduleGraph.map((mod) => (
                      <GlassPanel key={mod.name} elevation="subtle" className={styles.moduleNode}>
                        <h3 className={styles.moduleName}>{mod.name}</h3>
                        <p className={styles.moduleRole}>{mod.role}</p>
                        <div className={styles.moduleEdges}>
                          {mod.connectsTo.length > 0
                            ? `-> ${mod.connectsTo.join(', ')}`
                            : '-> Leaf persistence'}
                        </div>
                      </GlassPanel>
                    ))}
                  </div>
                </GlassPanel>

                <GlassPanel elevation="base" scrim className={styles.codePanel}>
                  <div className={styles.codeTopBar}>
                    <span>{project.programming.codeSnippet.filename}</span>
                    <span>{project.programming.codeSnippet.language}</span>
                  </div>
                  <pre className={styles.codePre}>
                    <code>{project.programming.codeSnippet.code}</code>
                  </pre>
                </GlassPanel>
              </div>
            </section>
          </Reveal>

          {project.programming.endpoints.length > 0 && (
            <Reveal delayMs={90}>
              <section className={styles.sectionGrid} aria-labelledby="cs-endpoints">
                <div className={styles.gutterCol}>
                  <span className="index-marker">03 / API CONTRACT</span>
                  <span className="eyebrow">Endpoints</span>
                </div>
                <div className={styles.bodyCol}>
                  <GlassPanel elevation="base" scrim className={styles.blockCard}>
                    <h2 id="cs-endpoints" className={styles.blockTitle}>
                      Key Endpoints
                    </h2>
                    <div className={styles.endpointTableWrap}>
                      <table className={styles.endpointTable}>
                        <thead>
                          <tr>
                            <th scope="col">Method</th>
                            <th scope="col">Path</th>
                            <th scope="col">Responsibility</th>
                          </tr>
                        </thead>
                        <tbody>
                          {project.programming.endpoints.map((ep) => (
                            <tr key={`${ep.method}-${ep.path}`}>
                              <td>
                                <span className={styles.methodPill}>{ep.method}</span>
                              </td>
                              <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>{ep.path}</td>
                              <td style={{ color: 'var(--ink-secondary)' }}>{ep.summary}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </GlassPanel>
                </div>
              </section>
            </Reveal>
          )}

          <Reveal delayMs={120}>
            <section className={styles.sectionGrid} aria-labelledby="cs-prog-outcome">
              <div className={styles.gutterCol}>
                <span className="index-marker">04 / OUTCOME</span>
                <span className="eyebrow">Delivery</span>
              </div>
              <div className={styles.bodyCol}>
                <GlassPanel elevation="base" scrim className={styles.blockCard}>
                  <h2 id="cs-prog-outcome" className={styles.blockTitle}>
                    Outcome
                  </h2>
                  <p className={styles.prose}>{project.programming.outcome}</p>
                </GlassPanel>
              </div>
            </section>
          </Reveal>
        </>
      )}
    </article>
  );
};
