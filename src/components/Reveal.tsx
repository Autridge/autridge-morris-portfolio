import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { motionAllowed } from './hero/motion.config';

export type RevealDirection = 'up' | 'left' | 'right' | 'scale';

export interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  durationMs?: number;
  direction?: RevealDirection;
  distance?: number;
  className?: string;
}

/**
 * Progressive-enhancement scroll reveal:
 * - Content is visible by default if JS fails or is delayed.
 * - Only applies initial translate/scale + opacity:0 once IntersectionObserver is confirmed.
 * - Includes a 1200ms safety timer so no block can ever remain hidden.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  durationMs = 480,
  direction = 'up',
  distance = 16,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState<boolean>(reducedMotion || !motionAllowed());

  useEffect(() => {
    if (reducedMotion || !motionAllowed()) {
      setRevealed(true);
      return;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    document.documentElement.setAttribute('data-reveal-ready', 'true');
    const el = ref.current;
    if (!el) return;
    const onMotionChange = (event: Event) => {
      if (!(event as CustomEvent<boolean>).detail) setRevealed(true);
    };
    window.addEventListener('abm-motion-change', onMotionChange);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );

    observer.observe(el);

    const safetyTimer = window.setTimeout(() => {
      setRevealed(true);
    }, 1200);

    return () => {
      window.removeEventListener('abm-motion-change', onMotionChange);
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`reveal-block ${className}`.trim()}
      data-revealed={revealed ? 'true' : 'false'}
      data-direction={direction}
      style={
        {
          '--reveal-delay': `${delayMs}ms`,
          '--reveal-dur': `${durationMs}ms`,
          '--reveal-y': `${distance}px`,
          '--reveal-x': `${distance}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};

interface RevealGroupContextValue {
  revealed: boolean;
  staggerMs: number;
  baseDelayMs: number;
}

const RevealGroupContext = createContext<RevealGroupContextValue | null>(null);

export interface RevealGroupProps {
  children: React.ReactNode;
  staggerMs?: number;
  baseDelayMs?: number;
  className?: string;
  role?: string;
  ariaLabel?: string;
}

/**
 * Observes a single parent container and cascades child `RevealItem` elements
 * smoothly in sequence—ideal for grids, tool strips, and multi-card rows.
 */
export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  staggerMs = 55,
  baseDelayMs = 0,
  className = '',
  role,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    document.documentElement.setAttribute('data-reveal-ready', 'true');
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    observer.observe(el);

    const safetyTimer = window.setTimeout(() => {
      setRevealed(true);
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [reducedMotion]);

  return (
    <RevealGroupContext.Provider value={{ revealed, staggerMs, baseDelayMs }}>
      <div ref={ref} className={className} role={role} aria-label={ariaLabel}>
        {children}
      </div>
    </RevealGroupContext.Provider>
  );
};

export interface RevealItemProps {
  children: React.ReactNode;
  index: number;
  direction?: RevealDirection;
  distance?: number;
  className?: string;
  role?: string;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  index,
  direction = 'up',
  distance = 18,
  className = '',
  role,
}) => {
  const group = useContext(RevealGroupContext);
  const revealed = group ? group.revealed : true;
  const delayMs = group ? group.baseDelayMs + index * group.staggerMs : 0;

  return (
    <div
      role={role}
      className={`reveal-block ${className}`.trim()}
      data-revealed={revealed ? 'true' : 'false'}
      data-direction={direction}
      style={
        {
          '--reveal-delay': `${delayMs}ms`,
          '--reveal-dur': '680ms',
          '--reveal-y': `${distance}px`,
          '--reveal-x': `${distance}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};
