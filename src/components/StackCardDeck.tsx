import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS, type ProjectItem, type Track } from '../data/content';
import styles from './StackCardDeck.module.css';

type FilterTrack = 'All' | Track;
const knownYear = (year: string) => year.toLowerCase() === 'unlisted' ? '' : year;

const ProjectModal: React.FC<{ project: ProjectItem; onClose: () => void; closeRef: React.MutableRefObject<HTMLButtonElement | null> }> = ({ project, onClose, closeRef }) => {
  const media = project.coverImage ?? project.graphics?.deliverables.find((item) => item.imageSrc)?.imageSrc;
  const links = [
    ...(project.externalLinks ?? []),
    ...(project.externalUrl ? [{ label: 'Behance', url: project.externalUrl }] : []),
    ...(project.liveUrl && !project.liveUrl.startsWith('[') ? [{ label: 'Live site', url: project.liveUrl }] : []),
    ...(project.repoUrl && !project.repoUrl.startsWith('[') ? [{ label: 'Repository', url: project.repoUrl }] : []),
  ];

  return <div className={styles.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <header className={styles.modalBar}>
        <span>({project.index}) {project.track.toUpperCase()}{knownYear(project.year) ? ` · ${knownYear(project.year)}` : ''}{project.rightsStatus !== 'Verified' ? ` · ${project.rightsStatus}` : ''}</span>
        <button ref={closeRef} type="button" onClick={onClose} className={styles.closeButton}>Close</button>
      </header>
      <div className={styles.modalContent}>
        <h2 className={styles.modalTitle} id="project-modal-title">{project.title}<span aria-hidden="true">▪</span></h2>
        <p className={styles.modalLead}>{project.hook}</p>
        {links.length > 0 && <nav className={styles.modalLinks} aria-label="Project links">{links.map((link) => <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noreferrer noopener">{link.label} ↗</a>)}</nav>}
        <div className={styles.modalMedia}>
          {media ? <img src={media} alt={`${project.title} project showcase`} /> : project.programming ? <pre><code>{project.programming.codeSnippet.code}</code></pre> : <span>{project.title}</span>}
        </div>
        <div className={styles.details}>
          {project.programming && <>
            <section><h3>Brief</h3><p>{project.programming.problem}</p></section>
            <section>
              <h3>Architecture</h3>
              <p>{project.programming.architecture}</p>
              <div className={styles.moduleGrid}>
                {project.programming.moduleGraph.map((module) => <article className={styles.moduleCard} key={module.name}>
                  <h4>{module.name}</h4>
                  <p>{module.role}</p>
                  <span>{module.connectsTo.length > 0 ? `Connects to: ${module.connectsTo.join(', ')}` : 'Leaf persistence'}</span>
                </article>)}
              </div>
              <div className={styles.codePanel}>
                <div><span>{project.programming.codeSnippet.filename}</span><span>{project.programming.codeSnippet.language}</span></div>
                <pre><code>{project.programming.codeSnippet.code}</code></pre>
              </div>
            </section>
            {project.programming.endpoints.length > 0 && <section>
              <h3>Key endpoints</h3>
              <div className={styles.endpointTableWrap}>
                <table className={styles.endpointTable}>
                  <thead><tr><th scope="col">Method</th><th scope="col">Path</th><th scope="col">Responsibility</th></tr></thead>
                  <tbody>{project.programming.endpoints.map((endpoint) => <tr key={`${endpoint.method}-${endpoint.path}`}>
                    <td>{endpoint.method}</td><td><code>{endpoint.path}</code></td><td>{endpoint.summary}</td>
                  </tr>)}</tbody>
                </table>
              </div>
            </section>}
            <section><h3>Outcome</h3><p>{project.programming.outcome}</p></section>
          </>}
          {project.graphics && <>
            <section><h3>Brief</h3><p>{project.graphics.brief}</p></section>
            <section><h3>Visual Concept</h3><p>{project.graphics.concept}</p></section>
            <section>
              <h3>Palette and typography</h3>
              <div className={styles.paletteGrid}>{project.graphics.palette.map((swatch) => <article className={styles.paletteCard} key={`${swatch.hex}-${swatch.name}`}>
                <span className={styles.swatch} style={{ backgroundColor: swatch.hex }} aria-hidden="true" />
                <strong>{swatch.name}</strong><code>{swatch.hex}</code><span>{swatch.role}</span>
              </article>)}</div>
              <div className={styles.typeSpecimen}>
                <div><span>Display: {project.graphics.typeSpecimen.displayFont}</span><span>Body: {project.graphics.typeSpecimen.bodyFont}</span></div>
                <p>{project.graphics.typeSpecimen.sampleLine}</p>
                <span>{project.graphics.typeSpecimen.note}</span>
              </div>
            </section>
            <section>
              <h3>Deliverables</h3>
              <div className={styles.gallery}>{project.graphics.deliverables.map((frame) => <figure key={frame.id}>
                {frame.imageSrc && frame.imageSrc !== media ? <img src={frame.imageSrc} alt={frame.caption} loading="lazy" /> : frame.imageSrc ? <div className={styles.placeholderArt}><span>Featured above · {frame.kind} · {frame.aspect}</span></div> : <div className={styles.placeholderArt}><span>{frame.kind} · {frame.aspect}</span><p>{frame.placeholderNote}</p></div>}
                <figcaption>{frame.caption}</figcaption>
              </figure>)}</div>
            </section>
            <section><h3>Process</h3><p>{project.graphics.process}</p></section>
            <section><h3>Outcome</h3><p>{project.graphics.outcome}</p></section>
            {project.graphics.credits.length > 0 && <section><h3>Credits</h3><ul>{project.graphics.credits.map((credit) => <li key={credit}>{credit}</li>)}</ul></section>}
          </>}
          <div className={styles.tags}>{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        </div>
      </div>
    </section>
  </div>;
};

export const StackCardDeck: React.FC = () => {
  const [filter, setFilter] = useState<FilterTrack>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const filtered = useMemo(() => filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.track === filter), [filter]);

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setActiveProject(null); return; }
      if (event.key !== 'Tab') return;
      const dialog = closeRef.current?.closest('[role="dialog"]');
      const elements = dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKeyDown); openerRef.current?.focus(); };
  }, [activeProject]);

  return <div>
    <div className={styles.filterBar} role="group" aria-label="Filter projects by track">
      {(['All', 'Programming', 'Graphics'] as FilterTrack[]).map((option) => <button key={option} type="button" onClick={() => setFilter(option)} aria-pressed={filter === option} className={`${styles.filterBtn} ${filter === option ? styles.filterActive : ''}`}>
        {option} ({option === 'All' ? PROJECTS.length : PROJECTS.filter((project) => project.track === option).length})
      </button>)}
    </div>
    <div className={styles.deck}>
      {filtered.map((project, index) => <article key={`${filter}-${project.slug}`} className={styles.card} style={{ '--card-index': index } as React.CSSProperties}>
        <div className={styles.cardCopy}>
          <div className={styles.meta}><span>({project.index})</span><span>{project.track.toUpperCase()}</span>{knownYear(project.year) && <span>{knownYear(project.year)}</span>}</div>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
          <div className={styles.tags}>{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          <button className={styles.openButton} type="button" onClick={(event) => { openerRef.current = event.currentTarget; setActiveProject(project); }}>Read case study</button>
        </div>
        <button className={styles.cardVisual} type="button" aria-label={`Open ${project.title} case study`} onClick={(event) => { openerRef.current = event.currentTarget; setActiveProject(project); }}>
          {project.coverImage ? <img src={project.coverImage} alt="" loading="lazy" /> : <span>{project.title}</span>}
        </button>
      </article>)}
    </div>
    {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} closeRef={closeRef} />}
  </div>;
};
