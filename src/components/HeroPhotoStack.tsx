import React, { useState } from "react";
import { motion } from "motion/react";
import { HERO_STACK_IMAGES, type HeroStackImage } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { SPRING_GENTLE } from "../lib/motion";
import styles from "./HeroPhotoStack.module.css";

interface HeroPhotoStackProps {
  items?: HeroStackImage[];
}

/**
 * Triple layered rounded-rectangle deck matching the GRAP visual language.
 * - Clicking the top card sends it smoothly behind and promotes the next card above it.
 * - Clicking either peeking card behind brings that specific card straight to the front.
 */
export const HeroPhotoStack: React.FC<HeroPhotoStackProps> = ({
  items = HERO_STACK_IMAGES,
}) => {
  const [order, setOrder] = useState<string[]>(() =>
    items.map((item) => item.id),
  );
  const reducedMotion = usePrefersReducedMotion();

  const itemMap = new Map(items.map((it) => [it.id, it]));

  const handleCardClick = (clickedId: string) => {
    setOrder((prev) => {
      const idx = prev.indexOf(clickedId);
      if (idx === -1) return prev;
      // Clicking the front card cycles it to the back so the next card rises above it
      if (idx === 0) {
        return [...prev.slice(1), prev[0]!];
      }
      // Clicking a peeking card behind brings it directly to the top
      return [clickedId, ...prev.filter((id) => id !== clickedId)];
    });
  };

  // Visual stack geometry for positions 0 (front), 1 (middle), 2 (back)
  const slotPose = [
    { x: 6, y: -2, rotate: 1.2, scale: 1, opacity: 1, zIndex: 30 },
    { x: -5, y: 4, rotate: -2.4, scale: 0.97, opacity: 0.88, zIndex: 20 },
    { x: -12, y: 9, rotate: -4.8, scale: 0.94, opacity: 0.68, zIndex: 10 },
  ] as const;

  return (
    <div className={styles.wrapper} aria-label="Interactive showcase deck">
      <div className={styles.stage}>
        {order.map((id, stackPos) => {
          const item = itemMap.get(id);
          if (!item) return null;
          const pose = slotPose[Math.min(stackPos, slotPose.length - 1)]!;
          const isFront = stackPos === 0;

          return (
            <motion.button
              key={item.id}
              type="button"
              className={styles.cardBtn}
              onClick={() => handleCardClick(item.id)}
              aria-label={
                isFront
                  ? `${item.label} (front) — click to bring next image to top`
                  : `${item.label} — click to bring to front`
              }
              initial={false}
              animate={{
                x: pose.x,
                y: pose.y,
                rotate: pose.rotate,
                scale: pose.scale,
                opacity: pose.opacity,
                zIndex: pose.zIndex,
              }}
              whileHover={
                reducedMotion
                  ? undefined
                  : isFront
                    ? { y: pose.y - 4, scale: 1.015 }
                    : { y: pose.y - 6, scale: pose.scale + 0.02 }
              }
              whileTap={
                reducedMotion ? undefined : { scale: pose.scale * 0.98 }
              }
              transition={reducedMotion ? { duration: 0 } : SPRING_GENTLE}
              style={{
                background: `linear-gradient(135deg, ${item.accentGradient[0]}, ${item.accentGradient[1]})`,
              }}
            >
              <div className={styles.cardInner}>
                {item.imageSrc && (
                  <>
                    <img
                      src={item.imageSrc}
                      alt={item.alt}
                      className={styles.cardImg}
                      loading="eager"
                    />
                    <span className={styles.cardScrim} aria-hidden="true" />
                  </>
                )}

                <div className={styles.cardTopBar}>
                  <span>({item.index})</span>
                  <span className={styles.cardCornerPlus} aria-hidden="true">
                    +
                  </span>
                </div>

                {!item.imageSrc && (
                  <span className={styles.placeholderGlyph} aria-hidden="true">
                    {item.index}
                  </span>
                )}

              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
