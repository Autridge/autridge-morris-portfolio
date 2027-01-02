import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_CONFIG } from "../data/content";
import { BackdropCanvas } from "./BackdropCanvas";
import { BreadcrumbsBar } from "./BreadcrumbsBar";
import { GlassPanel } from "./GlassPanel";
import styles from "./Layout.module.css";

export interface LayoutProps {
  children: React.ReactNode;
  backdropArtwork?: string;
  backdropColors?: [string, string];
  backdropGlyphs?: [string, string];
  showNavigation?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  backdropArtwork,
  backdropColors,
  backdropGlyphs,
  showNavigation = true,
}) => {
  const { pathname } = useLocation();
  const [progress, setProgress] = React.useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className={`${styles.shell} ${!showNavigation ? styles.shellWithoutNavigation : ""}`}>
      <div className={styles.progress} aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <BackdropCanvas
        artworkUrl={backdropArtwork}
        accentColors={backdropColors}
        glyphs={backdropGlyphs}
      />

      {showNavigation && <BreadcrumbsBar />}

      <main id="main-content" className={styles.main} tabIndex={-1}>
        <div key={pathname} className="page-transition">
          {children}
        </div>
      </main>

      <footer className={`container ${styles.footerWrap}`}>
        <GlassPanel
          as="div"
          elevation="subtle"
          scrim
          className={styles.footerPanel}
        >
          <div className={styles.footerBrand}>
            <p className={styles.footerTitle}>{SITE_CONFIG.fullName}<span aria-hidden="true">▪</span></p>
            <p className={styles.footerNote}>{SITE_CONFIG.tagline}</p>
          </div>

          <nav aria-label="Footer links" className={styles.footerLinks}>
            <Link to="/work">Work</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <a
              href={SITE_CONFIG.contact.behance}
              target="_blank"
              rel="noreferrer noopener"
            >
              Behance
            </a>
            <a href={`mailto:${SITE_CONFIG.contact.email}`}>
              {SITE_CONFIG.contact.email}
            </a>
          </nav>

          <div className={styles.footerBottom}>
            <span>
              &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.fullName}
            </span>
            <span>{SITE_CONFIG.availability.location}</span>
          </div>
        </GlassPanel>
      </footer>
    </div>
  );
};
