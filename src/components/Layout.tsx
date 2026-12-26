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
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  backdropArtwork,
  backdropColors,
  backdropGlyphs,
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <BackdropCanvas
        artworkUrl={backdropArtwork}
        accentColors={backdropColors}
        glyphs={backdropGlyphs}
      />

      <BreadcrumbsBar />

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
            <p className={styles.footerTitle}>{SITE_CONFIG.fullName}.</p>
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
