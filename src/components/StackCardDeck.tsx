import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS, type ProjectItem, type Track } from '../data/content';
import { ProjectModal } from './ProjectModal';
import styles from './StackCardDeck.module.css';

type FilterTrack = 'All' | Track;
const knownYear = (year: string) => year.toLowerCase() === 'unlisted' ? '' : year;

export const StackCardDeck: React.FC = () => {
  const [filter, setFilter] = useState<FilterTrack>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const filtered = useMemo(() => filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.track === filter), [filter]);

  useEffect(() => {
    if (!activeProject) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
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
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
      document.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus();
    };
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
