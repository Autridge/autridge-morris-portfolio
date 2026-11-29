import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Vertical offset range in px across scroll progress */
  offset?: number;
  className?: string;
}

/**
 * Motion-driven parallax wrapper animating strictly `transform` (y).
 * Falls back cleanly to static positioning under prefers-reduced-motion.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  offset = 36,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (reducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
};
