import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PROJECTS, SITE_CONFIG } from '../data/content';
import { GlassPanel } from './GlassPanel';
import { MetalButton } from './MetalButton';
import { MetalSurface } from './MetalSurface';
import { ThemeToggle } from './ThemeToggle';
import styles from './BreadcrumbsBar.module.css';

interface Crumb {
  label: string;
  to?: string;
}

const TOP_SECTIONS = [
  { label: 'Home', to: '/', idx: '00' },
  { label: 'Work', to: '/work', idx: '01' },
  { label: 'Experience', to: '/experience', idx: '02' },
  { label: 'About', to: '/about', idx: '03' },
  { label: 'Contact', to: '/contact', idx: '04' },
];

const HOME_ANCHORS = [
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Tools', href: '#tools' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
];

export const BreadcrumbsBar: React.FC = () => {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pathExpanded, setPathExpanded] = useState(false);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 680 : false
  );
  const barRef = useRef<HTMLDivElement | null>(null);
  const lastScrollY = useRef<number>(0);

  // Close menu & reset collapsed breadcrumb state on route change
  useEffect(() => {
    setMenuOpen(false);
    setPathExpanded(false);
  }, [pathname]);

  // Track narrow viewports for responsive middle-ancestor collapse
  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 680);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Hide on scroll down, immediately return on ANY scroll up; never hide when menu open
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastScrollY.current;
        if (menuOpen || y < 80) {
          setHidden(false);
        } else if (delta > 8) {
          setHidden(true);
        } else if (delta < -2) {
          setHidden(false);
        }
        lastScrollY.current = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  // Close drawer on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const crumbs: Crumb[] = useMemo(() => {
    if (pathname === '/') {
      return [{ label: 'Home' }];
    }
    const segments = pathname.split('/').filter(Boolean);
    const list: Crumb[] = [{ label: 'Home', to: '/' }];

    if (segments[0] === 'work') {
      if (segments.length === 1) {
        list.push({ label: 'Work' });
      } else {
        list.push({ label: 'Work', to: '/work' });
        const slug = segments[1];
        const match = PROJECTS.find((p) => p.slug === slug);
        list.push({ label: match ? match.title : slug ?? 'Case Study' });
      }
    } else if (segments[0] === 'experience') {
      list.push({ label: 'Experience' });
    } else if (segments[0] === 'about') {
      list.push({ label: 'About' });
    } else if (segments[0] === 'contact') {
      list.push({ label: 'Contact' });
    } else {
      list.push({ label: 'Not Found' });
    }

    return list;
  }, [pathname]);

  const shouldCollapseMiddle = isCompact && crumbs.length > 2 && !pathExpanded;

  return (
    <header className={`${styles.header} ${hidden ? styles.headerHidden : ''}`}>
      <GlassPanel innerRef={barRef} elevation="elevated" className={styles.bar}>
        <div className={styles.leftGroup}>
          <Link to="/" className={styles.wordmark} aria-label={`${SITE_CONFIG.fullName} — Home`}>
            <span>{SITE_CONFIG.wordmark.toLowerCase()}.</span>
          </Link>

          <span className={styles.divider} aria-hidden="true" />

          {pathname === '/' ? (
            <span className={styles.homeStatus}>
              <span aria-hidden="true" />
              {SITE_CONFIG.availability.badge}
            </span>
          ) : (
            <nav aria-label="Breadcrumb" className={styles.nav}>
              <ol className={styles.crumbList}>
                {shouldCollapseMiddle ? (
                  <>
                    <li className={styles.crumbItem}>
                      <Link to={crumbs[0]?.to ?? '/'} className={styles.crumbLink}>
                        {crumbs[0]?.label}
                      </Link>
                      <span className={styles.separator} aria-hidden="true">/</span>
                    </li>
                    <li className={styles.crumbItem}>
                      <button
                        type="button"
                        className={styles.ellipsisBtn}
                        aria-label="Show path"
                        aria-expanded={pathExpanded}
                        onClick={() => setPathExpanded(true)}
                      >
                        &hellip;
                      </button>
                      <span className={styles.separator} aria-hidden="true">/</span>
                    </li>
                    <li className={styles.crumbItem}>
                      <MetalSurface variant="button" strength={0.75} neighborRefs={[barRef]}>
                        <span className={styles.crumbCurrent} aria-current="page">
                          {crumbs[crumbs.length - 1]?.label}
                        </span>
                      </MetalSurface>
                    </li>
                  </>
                ) : (
                  crumbs.map((crumb, idx) => {
                    const isLast = idx === crumbs.length - 1;
                    return (
                      <li key={`${crumb.label}-${idx}`} className={styles.crumbItem}>
                        {isLast ? (
                          <MetalSurface variant="button" strength={0.75} neighborRefs={[barRef]}>
                            <span className={styles.crumbCurrent} aria-current="page">
                              {crumb.label}
                            </span>
                          </MetalSurface>
                        ) : (
                          <>
                            <Link to={crumb.to ?? '/'} className={styles.crumbLink}>
                              {crumb.label}
                            </Link>
                            <span className={styles.separator} aria-hidden="true">/</span>
                          </>
                        )}
                      </li>
                    );
                  })
                )}
              </ol>
            </nav>
          )}
        </div>

        <div className={styles.rightGroup}>
          <nav className={styles.quickLinks} aria-label="Section shortcuts">
            {pathname === '/'
              ? HOME_ANCHORS.map((item) => (
                  <a key={item.href} href={item.href} className={styles.quickLink}>
                    {item.label}
                  </a>
                ))
              : TOP_SECTIONS.slice(1).map((item) => {
                  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`${styles.quickLink} ${active ? styles.quickLinkActive : ''}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
          </nav>

          {pathname === '/' && (
            <MetalButton to="/contact" intent="primary" trailing="arrow">
              Hire me
            </MetalButton>
          )}

          <ThemeToggle neighborRefs={[barRef]} />

          <button
            type="button"
            className={styles.menuBtn}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 9h16M4 15h16" />
              </svg>
            )}
          </button>
        </div>
      </GlassPanel>

      {menuOpen && (
        <GlassPanel
          id="site-nav-drawer"
          elevation="elevated"
          scrim
          className={styles.drawer}
          role="region"
          aria-label="Primary sections"
        >
          <ul className={styles.drawerList}>
            {TOP_SECTIONS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.drawerLink}>
                  <span>{item.label}</span>
                  <span className="index-marker">({item.idx})</span>
                </Link>
              </li>
            ))}
          </ul>
        </GlassPanel>
      )}
    </header>
  );
};
