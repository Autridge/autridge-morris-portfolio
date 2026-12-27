import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PROJECTS, SITE_CONFIG } from "../data/content";
import { motionAllowed } from "./hero/motion.config";
import { MetalButton } from "./MetalButton";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./BreadcrumbsBar.module.css";

type SectionId =
  | "top"
  | "disciplines"
  | "tools"
  | "work"
  | "experience"
  | "contact";
type DockIcon = "home" | "layers" | "folder" | "activity" | "mail";

interface Crumb {
  label: string;
  to?: string;
}

const HOME_LINKS: Array<{ label: string; id: Exclude<SectionId, "top"> }> = [
  { label: "Disciplines", id: "disciplines" },
  { label: "Tools", id: "tools" },
  { label: "Projects", id: "work" },
  { label: "Experience", id: "experience" },
];

const DOCK_ITEMS: Array<{
  label: string;
  href: string;
  icon: DockIcon;
  section: SectionId;
  route?: string;
}> = [
  { label: "Home", href: "/", icon: "home", section: "top", route: "/" },
  {
    label: "Disciplines and tools",
    href: "/#disciplines",
    icon: "layers",
    section: "disciplines",
  },
  {
    label: "Projects",
    href: "/#work",
    icon: "folder",
    section: "work",
    route: "/work",
  },
  {
    label: "Experience",
    href: "/#experience",
    icon: "activity",
    section: "experience",
    route: "/experience",
  },
  {
    label: "Contact",
    href: "/#contact",
    icon: "mail",
    section: "contact",
    route: "/contact",
  },
];

const SECTION_IDS: Exclude<SectionId, "top">[] = [
  "disciplines",
  "tools",
  "work",
  "experience",
  "contact",
];

function getCrumbs(pathname: string): Crumb[] {
  if (pathname === "/") return [];
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Home", to: "/" }];

  if (segments[0] === "work" && segments.length > 1) {
    crumbs.push({ label: "Work", to: "/work" });
    const slug = segments[1];
    const project = PROJECTS.find((item) => item.slug === slug);
    crumbs.push({ label: project?.title ?? slug ?? "Case Study" });
  } else if (segments[0] === "work") {
    crumbs.push({ label: "Work" });
  } else if (segments[0] === "experience") {
    crumbs.push({ label: "Experience" });
  } else if (segments[0] === "about") {
    crumbs.push({ label: "About" });
  } else if (segments[0] === "contact") {
    crumbs.push({ label: "Contact" });
  } else {
    crumbs.push({ label: "Not Found" });
  }

  return crumbs;
}

function DockGlyph({ icon }: { icon: DockIcon }) {
  const shared = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "home":
      return (
        <svg {...shared}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v11h14V9M9 20v-6h6v6" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "folder":
      return (
        <svg {...shared}>
          <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H10l2 2h7.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Z" />
        </svg>
      );
    case "activity":
      return (
        <svg {...shared}>
          <path d="M3 12h4l2.2-6 4.1 12 2.2-6H21" />
        </svg>
      );
    case "mail":
      return (
        <svg {...shared}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
  }
}

function isModifiedClick(event: React.MouseEvent<HTMLAnchorElement>) {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export const BreadcrumbsBar: React.FC = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(() => {
    if (typeof window === "undefined") return false;
    const threshold = window.matchMedia("(max-width: 860px)").matches ? 24 : 32;
    return window.scrollY >= threshold;
  });
  const [activeSection, setActiveSection] = useState<SectionId>("top");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const homeTopRef = useRef(true);

  const crumbs = useMemo(() => getCrumbs(pathname), [pathname]);
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const showPrimaryNav = true;
  const cleanWordmark = useMemo(
    () =>
      SITE_CONFIG.wordmark
        .trim()
        .replace(/[.▪-]+$/, "")
        .toLowerCase(),
    [],
  );

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const threshold = window.matchMedia("(max-width: 860px)").matches
          ? 24
          : 32;
        setScrolled((previous) =>
          previous === y >= threshold ? previous : y >= threshold,
        );

        if (pathname === "/") {
          const atHome = y < 160;
          if (atHome !== homeTopRef.current) {
            homeTopRef.current = atHome;
            if (atHome) setActiveSection("top");
          }
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    homeTopRef.current = window.scrollY < 160;
    setActiveSection("top");
    setMobileMenuOpen(false);
  }, [pathname, isHome]);

  useEffect(() => {
    if (!isHome) return;
    const ratios = new Map<Exclude<SectionId, "top">, number>();
    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node !== null,
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = (entry.target as HTMLElement).id as Exclude<
            SectionId,
            "top"
          >;
          if (entry.isIntersecting) ratios.set(id, entry.intersectionRatio);
          else ratios.delete(id);
        });

        if (window.scrollY < 160) {
          setActiveSection("top");
          return;
        }

        const visible = [...ratios.entries()].sort((a, b) => b[1] - a[1]);
        if (visible[0]) setActiveSection(visible[0][0]);
      },
      {
        rootMargin: "-18% 0px -62% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isHome || !hash) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1)),
        );
        target?.scrollIntoView({
          behavior: motionAllowed() ? "smooth" : "instant",
          block: "start",
        });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [hash, isHome, pathname]);

  const goToSection = useCallback(
    (id: Exclude<SectionId, "top">) => {
      const nextHash = `#${id}`;
      if (pathname === "/" && hash === nextHash) {
        document.getElementById(id)?.scrollIntoView({
          behavior: motionAllowed() ? "smooth" : "instant",
          block: "start",
        });
        return;
      }
      navigate({ pathname: "/", hash: nextHash });
    },
    [hash, navigate, pathname],
  );

  const onSectionClick =
    (id: Exclude<SectionId, "top">) =>
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (isModifiedClick(event)) return;
      event.preventDefault();
      goToSection(id);
    };

  const onHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    if (!isHome) {
      navigate("/");
      return;
    }
    if (hash) navigate("/");
    window.scrollTo({
      top: 0,
      behavior: motionAllowed() ? "smooth" : "instant",
    });
  };

  const isDockActive = (item: (typeof DOCK_ITEMS)[number]) => {
    if (item.section === "top") return isHome && activeSection === "top";
    if (isHome) {
      return (
        item.section === activeSection ||
        (item.section === "disciplines" && activeSection === "tools")
      );
    }
    return Boolean(
      item.route &&
      (pathname === item.route || pathname.startsWith(`${item.route}/`)),
    );
  };

  const mobileCrumbs = crumbs.slice(-2);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={styles.header}
      data-scrolled={scrolled ? "true" : "false"}
    >
      <div className={styles.desktopWrap}>
        <div className={styles.desktopBar}>
          <div className={styles.desktopLeft}>
            <Link
              to="/"
              onClick={onHomeClick}
              className={styles.wordmark}
              aria-label={`${SITE_CONFIG.fullName} — Home`}
            >
              <span>{cleanWordmark}</span>
              <span className={styles.wordmarkDot} aria-hidden="true" />
            </Link>
          </div>

          {showPrimaryNav ? (
            <nav className={styles.desktopNav} aria-label="Primary navigation">
              {HOME_LINKS.map((item) => {
                const active = isHome && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={onSectionClick(item.id)}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                    aria-current={active ? "location" : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
              <Link
                to="/about"
                className={`${styles.navLink} ${isAbout ? styles.navLinkActive : ""}`}
                aria-current={isAbout ? "page" : undefined}
              >
                About
              </Link>
            </nav>
          ) : (
            <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
              <ol className={styles.breadcrumbList}>
                {crumbs.map((crumb, index) => {
                  const current = index === crumbs.length - 1;
                  return (
                    <li
                      key={`${crumb.label}-${index}`}
                      className={styles.breadcrumbItem}
                    >
                      {current ? (
                        <span
                          aria-current="page"
                          className={styles.breadcrumbCurrent}
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <Link
                          to={crumb.to ?? "/"}
                          className={styles.breadcrumbLink}
                        >
                          {crumb.label}
                        </Link>
                      )}
                      {!current && (
                        <span
                          className={styles.breadcrumbSeparator}
                          aria-hidden="true"
                        >
                          /
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          <div className={styles.desktopRight}>
            <ThemeToggle />
            <MetalButton
              to="/contact"
              intent="primary"
              trailing="none"
              className={styles.hireButton}
              ariaLabel="Hire me"
              disableFx
            >
              Hire me
            </MetalButton>
          </div>
        </div>
      </div>

      <div className={styles.mobileTopbar}>
        <div className={styles.mobileIdentity}>
          <Link
            to="/"
            onClick={onHomeClick}
            className={styles.wordmark}
            aria-label={`${SITE_CONFIG.fullName} — Home`}
          >
            <span>{cleanWordmark}</span>
            <span className={styles.wordmarkDot} aria-hidden="true" />
          </Link>
          <span
            className={styles.mobileStatusDot}
            aria-label={SITE_CONFIG.availability.badge}
          />
          {!isHome && (
            <nav className={styles.mobileBreadcrumb} aria-label="Breadcrumb">
              <ol>
                {mobileCrumbs.map((crumb, index) => {
                  const current = index === mobileCrumbs.length - 1;
                  return (
                    <li key={`${crumb.label}-${index}`}>
                      {current ? (
                        <span
                          aria-current="page"
                          className={styles.mobileBreadcrumbCurrent}
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <Link
                          to={crumb.to ?? "/"}
                          aria-label={`Back to ${crumb.label}`}
                        >
                          ← {crumb.label}
                        </Link>
                      )}
                      {!current && <span aria-hidden="true">/</span>}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>
        <ThemeToggle />
        <button
          ref={menuButtonRef}
          type="button"
          className={styles.mobileMenuButton}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-section-menu"
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{mobileMenuOpen ? "×" : "☰"}</span>
        </button>
      </div>

      <nav
        id="mobile-section-menu"
        className={styles.mobileMenu}
        aria-label="Mobile navigation"
        hidden={!mobileMenuOpen}
      >
        {HOME_LINKS.map((item) => (
          <a
            key={item.id}
            href={`/#${item.id}`}
            onClick={(event) => {
              onSectionClick(item.id)(event);
              setMobileMenuOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
        <Link
          to="/about"
          className={isAbout ? styles.mobileMenuActive : undefined}
          aria-current={isAbout ? "page" : undefined}
          onClick={() => setMobileMenuOpen(false)}
        >
          About
        </Link>
        <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
          Hire me
        </Link>
      </nav>

      <nav className={styles.mobileDock} aria-label="Primary navigation">
        {DOCK_ITEMS.map((item) => {
          const active = isDockActive(item);
          const current = active
            ? item.section === "top" || (item.route && pathname !== "/")
              ? "page"
              : "location"
            : undefined;
          return (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              aria-current={current}
              className={`${styles.dockItem} ${active ? styles.dockItemActive : ""}`}
              onClick={
                item.section === "top"
                  ? onHomeClick
                  : onSectionClick(item.section as Exclude<SectionId, "top">)
              }
            >
              <DockGlyph icon={item.icon} />
              <span className={styles.dockLabel}>{item.label}</span>
              <span className={styles.dockActiveDot} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
    </header>
  );
};
