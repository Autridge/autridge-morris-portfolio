import React, { useRef } from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import { motion, useInView, useScroll, useSpring, useTransform } from 'motion/react';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { EASE_OUT_EXPO, SPRING_DOT, SPRING_TIMELINE_SPINE } from '../lib/motion';
import { GlassPanel } from './GlassPanel';
import { MetalSurface } from './MetalSurface';
import styles from './ExperienceTimeline.module.css';

interface TimelineRowProps {
  entry: TimelineEntry;
  isLast: boolean;
  index: number;
  total: number;
}

const TimelineRow: React.FC<TimelineRowProps> = ({ entry, isLast, index, total }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rowRef = useRef<HTMLLIElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Trigger milestone entrance once reached, and track live reading focus band
  const hasReached = useInView(rowRef, { once: true, margin: '0px 0px -12% 0px' });
  const isInFocus = useInView(rowRef, { margin: '-18% 0px -28% 0px' });

  // Continuous scroll progress across this individual row
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 82%', 'end 52%'],
  });

  // Smooth spring-damped progress beam that draws the spine downward segment by segment
  const segmentScaleY = useSpring(scrollYProgress, SPRING_TIMELINE_SPINE);

  // Subtle 3-layer spatial parallax (strictly transform, GPU-composited)
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const cardY = useTransform(parallaxProgress, [0, 1], [18, -18]);
  const dotY = useTransform(parallaxProgress, [0, 1], [-8, 8]);
  const dateY = useTransform(parallaxProgress, [0, 1], [8, -8]);

  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const dotActive = Boolean(entry.inProgress) || isInFocus;

  return (
    <TimelineItem
      ref={rowRef as React.Ref<HTMLLIElement>}
      component="li"
      className={styles.item}
      sx={{ '&::before': { display: 'none' } }}
    >
      {/* Left Column: Chronological <time> + subtle horizontal glide & parallax */}
      <TimelineOppositeContent className={styles.opposite}>
        <motion.div
          className={styles.oppositeInner}
          initial={reducedMotion ? false : { opacity: 0, x: -16 }}
          animate={
            reducedMotion || hasReached
              ? { opacity: 1, x: 0 }
              : { opacity: 0, x: -16 }
          }
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.04 }}
          style={reducedMotion ? undefined : { y: dateY }}
        >
          <time
            dateTime={entry.dateTime}
            className={`${styles.timeTag} ${!dotActive && !hasReached ? styles.timeTagMuted : ''}`}
          >
            {entry.displayDate}
          </time>
          <span className={styles.location}>{entry.location}</span>
          <span className={styles.depthIndex}>{indexLabel}</span>
        </motion.div>
      </TimelineOppositeContent>

      {/* Center Spine: MetalFX Dot Ignition + Scroll-Drawn Segment Beam */}
      <TimelineSeparator className={styles.separator}>
        <motion.div
          className={styles.dotWrap}
          initial={reducedMotion ? false : { scale: 0.78, opacity: 0.45 }}
          animate={
            reducedMotion || hasReached
              ? { scale: dotActive ? 1.06 : 1, opacity: 1 }
              : { scale: 0.78, opacity: 0.45 }
          }
          transition={SPRING_DOT}
          style={reducedMotion ? undefined : { y: dotY }}
        >
          <MetalSurface
            variant="circle"
            strength={entry.inProgress ? 1.35 : isInFocus ? 1.15 : 0.85}
            neighborRefs={[cardRef]}
            alwaysReflect={dotActive}
            sheenOrigin={{ x: '4%', y: '28%' }}
          >
            <TimelineDot
              aria-label={entry.inProgress ? 'In progress milestone' : 'Completed milestone'}
              className={[
                styles.dotHost,
                entry.inProgress ? styles.dotInProgress : '',
                hasReached && !entry.inProgress ? styles.dotReached : '',
              ]
                .filter(Boolean)
                .join(' ')}
              sx={{
                boxShadow: 'none',
                margin: 0,
                padding: 0,
              }}
            >
              {entry.inProgress ? (
                <>
                  <span className={`${styles.pulseRing} timeline-pulse-ring`} aria-hidden="true" />
                  <span className={`${styles.spinnerArc} timeline-spinner-ring`} aria-hidden="true" />
                  <span className="sr-only">In progress</span>
                </>
              ) : (
                <span className="sr-only">Completed</span>
              )}
            </TimelineDot>
          </MetalSurface>
        </motion.div>

        {/* Connector stops cleanly at the last dot; fills smoothly as scroll deepens */}
        {!isLast && (
          <TimelineConnector className={styles.connector}>
            <motion.span
              aria-hidden="true"
              className={styles.connectorFill}
              style={reducedMotion ? { scaleY: 1 } : { scaleY: segmentScaleY }}
            />
          </TimelineConnector>
        )}
      </TimelineSeparator>

      {/* Right Column: Milestone Card with directional reveal, parallax & staggered bullets */}
      <TimelineContent className={styles.contentCol}>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 22, y: 16, scale: 0.985 }}
          animate={
            reducedMotion || hasReached
              ? { opacity: 1, x: 0, y: 0, scale: 1 }
              : { opacity: 0, x: 22, y: 16, scale: 0.985 }
          }
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO, delay: 0.06 }}
          style={reducedMotion ? undefined : { y: cardY }}
        >
          <GlassPanel
            innerRef={cardRef}
            as="article"
            elevation={isInFocus ? 'elevated' : 'base'}
            scrim
            className={`${styles.card} ${isInFocus ? styles.cardFocused : ''}`}
          >
            <div className={styles.mobileTime}>
              <time dateTime={entry.dateTime} className={styles.timeTag}>
                {entry.displayDate}
              </time>
              <span className={styles.location}>· {entry.location}</span>
            </div>

            <div className={styles.cardHeader}>
              <span className="index-marker">({String(index + 1).padStart(2, '0')})</span>
              <span className={styles.trackTag}>{entry.track}</span>
              {entry.inProgress && (
                <span className={styles.inProgressPill}>
                  <span className={styles.inProgressDot} aria-hidden="true" />
                  In progress
                </span>
              )}
              {entry.isPlaceholder && (
                <span className="index-marker" style={{ color: 'var(--accent-warm)' }}>
                  [PLACEHOLDER]
                </span>
              )}
            </div>

            <h3 className={styles.title}>{entry.title}</h3>
            <p className={styles.org}>{entry.organization}</p>
            <p className={styles.summary}>{entry.summary}</p>

            <ul className={styles.highlights}>
              {entry.highlights.map((bullet, bIdx) => (
                <motion.li
                  key={bullet}
                  className={styles.highlightItem}
                  initial={reducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={
                    reducedMotion || hasReached
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 10 }
                  }
                  transition={{
                    duration: 0.5,
                    ease: EASE_OUT_EXPO,
                    delay: 0.14 + bIdx * 0.07,
                  }}
                >
                  {bullet}
                </motion.li>
              ))}
            </ul>
          </GlassPanel>
        </motion.div>
      </TimelineContent>
    </TimelineItem>
  );
};

export interface ExperienceTimelineProps {
  entries?: TimelineEntry[];
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  entries = TIMELINE_ENTRIES,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Overall timeline depth progress bar (scales cleanly regardless of how deep the CV grows)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const totalDepthScaleX = useSpring(scrollYProgress, SPRING_TIMELINE_SPINE);
  const ambientY = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <div ref={containerRef} className={styles.wrap}>
      <motion.div
        aria-hidden="true"
        className={styles.ambientBeam}
        style={reducedMotion ? undefined : { y: ambientY }}
      />

      <div className={styles.depthHeader} aria-hidden="true">
        <span>TIMELINE // {entries.length} MILESTONES</span>
        <span className={styles.depthProgressWrap}>
          <span>SCROLL DEPTH</span>
          <span className={styles.depthBarTrack}>
            <motion.span
              className={styles.depthBarFill}
              style={{
                display: 'block',
                scaleX: reducedMotion ? 1 : totalDepthScaleX,
              }}
            />
          </span>
        </span>
      </div>

      <Timeline
        component="ol"
        aria-label="Career and education timeline"
        className={styles.muiList}
      >
        {entries.map((entry, idx) => (
          <TimelineRow
            key={entry.id}
            entry={entry}
            index={idx}
            total={entries.length}
            isLast={idx === entries.length - 1}
          />
        ))}
      </Timeline>
    </div>
  );
};
