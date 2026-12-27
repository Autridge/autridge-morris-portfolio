import React, { useState, useEffect, useRef, useCallback } from "react";
import { animate, remove, stagger } from "animejs";
import { TIMELINE_ENTRIES, type TimelineEntry } from "../data/content";
import { GlassPanel } from "./GlassPanel";
import { MetalSurface } from "./MetalSurface";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import styles from "./ExperienceTimeline.module.css";

const TRACK_CONFIG: Record<
  string,
  { label: string; lineClass: string; dotClass: string }
> = {
  Programming: {
    label: "Backend & APIs",
    lineClass: styles.lineProgramming ?? "",
    dotClass: styles.dotProgramming ?? "",
  },
  Graphics: {
    label: "Brand & Identity",
    lineClass: styles.lineGraphics ?? "",
    dotClass: styles.dotGraphics ?? "",
  },
  Education: {
    label: "Academic & Foundation",
    lineClass: styles.lineEducation ?? "",
    dotClass: styles.dotEducation ?? "",
  },
};

function getStationBadgeLabel(entry: TimelineEntry): {
  dateStr: string;
  stationName: string;
} {
  const datePart = entry.dateTime; // e.g. "2026-10"
  const year = datePart.slice(0, 4);
  const month = datePart.length >= 7 ? datePart.slice(5, 7) : "";
  const monthNames: Record<string, string> = {
    "01": "Jan",
    "02": "Feb",
    "03": "Mar",
    "04": "Apr",
    "05": "May",
    "06": "Jun",
    "07": "Jul",
    "08": "Aug",
    "09": "Sep",
    "10": "Oct",
    "11": "Nov",
    "12": "Dec",
  };
  const shortYear = "'" + year.slice(2);
  const dateStr = month ? `${monthNames[month]} ${shortYear}` : year;

  const idMap: Record<string, string> = {
    "the-gym-rwanda-phase-2": "The Gym II",
    "nwa-second-stage": "NWA",
    "the-gym-rwanda-phase-1": "The Gym I",
    "oseas-hackathon": "OSEAS",
    "politely-handled": "Politely Handled",
    "flair-media": "Flair Media",
    "drip-town": "Drip Town",
    "ulk-csse": "ULK",
    "independent-design-practice": "Independent",
    "cyprus-international-university": "Cyprus Int'l",
    "st-michael-high-school": "St. Michael",
  };

  const stationName =
    idMap[entry.id] ||
    entry.organization.split("·")[0]?.split("(")[0]?.trim() ||
    entry.organization;
  return { dateStr, stationName };
}

export const ExperienceTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeEntry: TimelineEntry | undefined =
    TIMELINE_ENTRIES[activeIndex] ?? TIMELINE_ENTRIES[0];
  const reducedMotion = usePrefersReducedMotion();

  const spineTrackRef = useRef<SVGSVGElement | null>(null);
  const trackLineRef = useRef<SVGLineElement | null>(null);
  const pulseLineRef = useRef<SVGLineElement | null>(null);
  const stationListRef = useRef<HTMLOListElement | null>(null);
  const stationRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const ribbonStationRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const highlightsRef = useRef<HTMLUListElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Synchronize desktop SVG vertical circuit trace
  const updateCircuitLine = useCallback(() => {
    if (!pulseLineRef.current || !spineTrackRef.current) return;
    if (window.innerWidth <= 860) return;
    if (stationListRef.current) {
      spineTrackRef.current.style.height = `${stationListRef.current.offsetHeight + 24}px`;
    }

    const currentBtn = stationRefs.current[activeIndex];
    const firstBtn = stationRefs.current[0];
    if (!currentBtn || !firstBtn) return;

    const firstNode = firstBtn.querySelector(`.${styles.nodeHolder}`);
    const currentNode = currentBtn.querySelector(`.${styles.nodeHolder}`);
    if (!firstNode || !currentNode) return;

    const svgRect = spineTrackRef.current.getBoundingClientRect();
    const firstNodeRect = firstNode.getBoundingClientRect();
    const currentNodeRect = currentNode.getBoundingClientRect();
    const centerX = firstNodeRect.left + firstNodeRect.width / 2 - svgRect.left;
    const startY = firstNodeRect.top + firstNodeRect.height / 2 - svgRect.top;
    const targetY = currentNodeRect.top + currentNodeRect.height / 2 - svgRect.top;

    if (trackLineRef.current) {
      trackLineRef.current.setAttribute("x1", String(centerX));
      trackLineRef.current.setAttribute("x2", String(centerX));
      trackLineRef.current.setAttribute("y1", String(startY));
    }
    pulseLineRef.current.setAttribute("x1", String(centerX));
    pulseLineRef.current.setAttribute("x2", String(centerX));
    pulseLineRef.current.setAttribute("y1", String(startY));

    if (reducedMotion) {
      pulseLineRef.current.setAttribute("y2", String(targetY));
      return;
    }

    remove(pulseLineRef.current);
    animate(pulseLineRef.current, {
      y2: targetY,
      duration: 520,
      ease: "outExpo",
    });
  }, [activeIndex, reducedMotion]);

  // Keep both traces aligned after text wrapping, font loading, and resizing.
  useEffect(() => {
    let frame = 0;
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateCircuitLine);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    if (spineTrackRef.current) observer.observe(spineTrackRef.current);
    if (stationListRef.current) observer.observe(stationListRef.current);
    stationRefs.current.forEach((station) => station && observer.observe(station));
    window.addEventListener("resize", scheduleUpdate);
    document.fonts.addEventListener("loadingdone", scheduleUpdate);
    scheduleUpdate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", scheduleUpdate);
      document.fonts.removeEventListener("loadingdone", scheduleUpdate);
    };
  }, [updateCircuitLine]);

  // Handle station selection with auto-centering on mobile badge ribbon
  const selectStation = useCallback((idx: number) => {
    setActiveIndex(idx);

    if (typeof window !== "undefined" && window.innerWidth <= 860) {
      ribbonStationRefs.current[idx]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });

      window.setTimeout(() => {
        stageRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 50);
    }
  }, []);

  useEffect(() => {
    updateCircuitLine();

    if (reducedMotion) return;

    const targetNode = stationRefs.current[activeIndex]?.querySelector(
      `.${styles.nodeMarker}`,
    );
    if (targetNode) {
      animate(targetNode, {
        translateY: [8, 0],
        opacity: [0.55, 1],
        duration: 220,
        ease: "outExpo",
      });
    }

    if (stageRef.current) {
      remove(stageRef.current);
      animate(stageRef.current, {
        translateY: [16, 0],
        opacity: [0.35, 1],
        scale: [0.985, 1],
        duration: 400,
        ease: "outExpo",
      });
    }

    if (highlightsRef.current) {
      const items = highlightsRef.current.querySelectorAll("li");
      remove(items);
      animate(items, {
        translateX: [-10, 0],
        opacity: [0, 1],
        delay: stagger(60, { start: 80 }),
        duration: 360,
        ease: "outQuad",
      });
    }
  }, [activeIndex, reducedMotion, updateCircuitLine]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchEndX - touchStartX.current;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0 && activeIndex < TIMELINE_ENTRIES.length - 1) {
        selectStation(activeIndex + 1);
      } else if (deltaX > 0 && activeIndex > 0) {
        selectStation(activeIndex - 1);
      }
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectStation(
        activeIndex < TIMELINE_ENTRIES.length - 1 ? activeIndex + 1 : 0,
      );
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectStation(
        activeIndex > 0 ? activeIndex - 1 : TIMELINE_ENTRIES.length - 1,
      );
    }
  };

  if (!activeEntry) return null;

  return (
    <div className={styles.metroWrapper} onKeyDown={handleKeyDown}>
      {/* Top Station Headbar */}
      <div className={styles.metroHeader}>
        <div className={styles.headerLeft}>
          <span className={styles.headerDot} aria-hidden="true" />
          <span className={styles.headerCode}>
            TRANSIT_CV // {TIMELINE_ENTRIES.length} STATIONS
          </span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.stationCounter}>
            STATION {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(TIMELINE_ENTRIES.length).padStart(2, "0")}
          </span>
          <div className={styles.stepControls}>
            <button
              type="button"
              className={styles.stepBtn}
              onClick={() => selectStation(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous station"
            >
              ←
            </button>
            <button
              type="button"
              className={styles.stepBtn}
              onClick={() =>
                selectStation(
                  Math.min(TIMELINE_ENTRIES.length - 1, activeIndex + 1),
                )
              }
              disabled={activeIndex === TIMELINE_ENTRIES.length - 1}
              aria-label="Next station"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* HORIZONTAL TRANSIT BADGE STRIP */}
      <div
        className={styles.badgeStripTrack}
        role="region"
        aria-label="Transit Subway Line"
      >
        <div className={styles.subwayRailBar} aria-hidden="true">
          <div
            className={styles.subwayRailActiveBeam}
            style={{
              width: `${((activeIndex + 0.5) / TIMELINE_ENTRIES.length) * 100}%`,
            }}
          />
        </div>

        <div className={styles.badgeStripScroll}>
          <ol className={styles.badgeStripList}>
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isActive = idx === activeIndex;
              const { dateStr, stationName } = getStationBadgeLabel(entry);
              const trackConfig = TRACK_CONFIG[entry.track] || {
                label: entry.track,
                lineClass: "",
                dotClass: "",
              };

              return (
                <li key={entry.id} className={styles.badgeStationItem}>
                  <button
                    ref={(el) => {
                      ribbonStationRefs.current[idx] = el;
                    }}
                    type="button"
                    className={`${styles.metroBadge} ${isActive ? styles.metroBadgeActive : ""}`}
                    onClick={() => selectStation(idx)}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Station ${idx + 1}: ${stationName}, ${entry.displayDate}`}
                  >
                    <span
                      className={`${styles.badgeDot} ${trackConfig.dotClass} ${
                        entry.inProgress ? styles.badgeDotPulse : ""
                      }`}
                      aria-hidden="true"
                    >
                      ●
                    </span>
                    <span className={styles.badgeTimeText}>{dateStr}:</span>
                    <span className={styles.badgeStationName}>
                      {stationName}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className={styles.metroGrid}>
        {/* Desktop Left Rail: Vertical Subway Line */}
        <nav className={styles.spineRail} aria-label="Desktop Station Spine">
          <svg
            className={styles.spineSvg}
            ref={spineTrackRef}
            aria-hidden="true"
          >
            <line
              x1="20"
              y1="24"
              x2="20"
              y2="100%"
              ref={trackLineRef}
              className={styles.spineTrackMuted}
            />
            <line
              x1="20"
              y1="24"
              x2="20"
              y2="24"
              ref={pulseLineRef}
              className={styles.spinePulseActive}
            />
          </svg>

          <ol ref={stationListRef} className={styles.stationList}>
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isActive = idx === activeIndex;
              const trackConfig = TRACK_CONFIG[entry.track] || {
                label: entry.track,
                lineClass: "",
                dotClass: "",
              };

              return (
                <li key={entry.id} className={styles.stationItem}>
                  <button
                    ref={(el) => {
                      stationRefs.current[idx] = el;
                    }}
                    type="button"
                    className={`${styles.stationBtn} ${isActive ? styles.stationBtnActive : ""}`}
                    onClick={() => selectStation(idx)}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <div className={styles.nodeHolder}>
                      {entry.inProgress ? (
                        <div className={styles.inProgressRing}>
                          <span
                            className={`${styles.nodeMarker} ${trackConfig.dotClass}`}
                          />
                        </div>
                      ) : (
                        <span
                          className={`${styles.nodeMarker} ${trackConfig.dotClass}`}
                        />
                      )}
                    </div>

                    <div className={styles.stationMeta}>
                      <div className={styles.stationMetaTop}>
                        <time
                          className={styles.stationYear}
                          dateTime={entry.dateTime}
                        >
                          {entry.displayDate.split("—")[0]?.trim()}
                        </time>
                        <span
                          className={`${styles.miniTrackBadge} ${trackConfig.lineClass}`}
                        >
                          {entry.track.slice(0, 4).toUpperCase()}
                        </span>
                      </div>
                      <span className={styles.stationTitle}>{entry.title}</span>
                      <span className={styles.stationOrg}>
                        {entry.organization.split("·")[0]?.trim()}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Right Column: Focal Glass Display Stage */}
        <div
          className={styles.stageCol}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <GlassPanel className={styles.stageCard} scrim>
            <div ref={stageRef} className={styles.stageInner}>
              <div className={styles.stageTop}>
                <div className={styles.stageIdentity}>
                  <div className={styles.stageBadgeRow}>
                    <span
                      className={`${styles.stageTrackPill} ${TRACK_CONFIG[activeEntry.track]?.lineClass}`}
                    >
                      {activeEntry.track.toUpperCase()}
                    </span>
                    {activeEntry.inProgress && (
                      <MetalSurface variant="button" strength={0.8}>
                        <span className={styles.liveTag}>
                          <span className={styles.liveDot} aria-hidden="true" />
                          IN PROGRESS
                        </span>
                      </MetalSurface>
                    )}
                  </div>
                  <h3 className={styles.entryTitle}>{activeEntry.title}</h3>
                  <div className={styles.orgLocationRow}>
                    <span className={styles.orgName}>
                      {activeEntry.organization}
                    </span>
                    <span className={styles.bulletSep} aria-hidden="true">
                      ·
                    </span>
                    <span className={styles.locName}>
                      {activeEntry.location}
                    </span>
                  </div>
                </div>

                <div className={styles.dateBadge}>
                  <span className={styles.dateLabel}>TIMEFRAME</span>
                  <time
                    className={styles.dateValue}
                    dateTime={activeEntry.dateTime}
                  >
                    {activeEntry.displayDate}
                  </time>
                </div>
              </div>

              <p className={styles.summaryText}>{activeEntry.summary}</p>

              <div className={styles.highlightsBox}>
                <span className={styles.highlightsTitle}>
                  KEY DELIVERABLES & IMPACT
                </span>
                <ul ref={highlightsRef} className={styles.highlightsList}>
                  {activeEntry.highlights.map((item, i) => (
                    <li key={i} className={styles.highlightItem}>
                      <span
                        className={styles.highlightBullet}
                        aria-hidden="true"
                      >
                        ▹
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.stageFooter}>
                <span className={styles.footerHint}>
                  <span className={styles.desktopHint}>
                    Press ↑ / ↓ or click any station to jump
                  </span>
                  <span className={styles.mobileHint}>
                    Swipe card left / right to browse
                  </span>
                </span>
                <span className={styles.stationIndexTag}>
                  INDEX {String(activeIndex + 1).padStart(2, "0")} OF {TIMELINE_ENTRIES.length}
                </span>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
};
