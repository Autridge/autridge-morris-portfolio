import React, { useEffect, useRef } from "react";
import { createAnimatable, createScope } from "animejs";
import { hero } from "./content";
import { createMotionSpring, MOTION, motionAllowed } from "./motion.config";
import styles from "./PhotoStack.module.css";

export const PhotoStack: React.FC = () => {
  const wrap = useRef<HTMLDivElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const bounds = useRef<DOMRect>({
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0,
  } as DOMRect);
  const animatable = useRef<ReturnType<typeof createAnimatable> | null>(null);
  const scope = useRef<ReturnType<typeof createScope> | null>(null);
  const inView = useRef(true);

  useEffect(() => {
    if (!stage.current || !wrap.current) return;
    scope.current = createScope({ root: wrap.current }).add(() => {
      animatable.current = createAnimatable(stage.current!, {
        rotateX: {
          duration: MOTION.duration.micro,
          ease: createMotionSpring(),
        },
        rotateY: {
          duration: MOTION.duration.micro,
          ease: createMotionSpring(),
        },
      });
    });
    const measure = () => {
      if (stage.current) bounds.current = stage.current.getBoundingClientRect();
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage.current);
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = Boolean(entry?.isIntersecting);
      if (!inView.current) {
        animatable.current?.rotateX?.(0);
        animatable.current?.rotateY?.(0);
      }
    });
    observer.observe(wrap.current);
    const motionChanged = () => {
      if (!motionAllowed()) {
        animatable.current?.rotateX?.(0);
        animatable.current?.rotateY?.(0);
      }
    };
    window.addEventListener("abm-motion-change", motionChanged);
    const visibilityChanged = () => {
      if (document.hidden) motionChanged();
    };
    document.addEventListener("visibilitychange", visibilityChanged);
    return () => {
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("abm-motion-change", motionChanged);
      document.removeEventListener("visibilitychange", visibilityChanged);
      scope.current?.revert();
      scope.current = null;
      animatable.current = null;
    };
  }, []);

  return (
    <div ref={wrap} className={styles.wrap} data-hero-photo>
      <div
        ref={stage}
        className={styles.stage}
        onPointerMove={(event) => {
          if (
            !motionAllowed() ||
            !inView.current ||
            document.hidden ||
            event.pointerType !== "mouse"
          )
            return;
          const rect = bounds.current;
          if (!rect.width || !rect.height) return;
          animatable.current?.rotateX?.(
            -((event.clientY - rect.top) / rect.height - 0.5) *
              MOTION.threshold.tilt,
          );
          animatable.current?.rotateY?.(
            ((event.clientX - rect.left) / rect.width - 0.5) *
              MOTION.threshold.tilt,
          );
        }}
        onPointerLeave={() => {
          animatable.current?.rotateX?.(0);
          animatable.current?.rotateY?.(0);
        }}
      >
        {hero.images.map((image, index) => (
          <div
            key={image.id}
            className={styles.card}
            style={{
              zIndex: 30 - index * 10,
              transform: `translate3d(${-index * 9}px, ${index * 8}px, ${-index * 12}px) rotate(${[1, -2.4, -4.8][index]}deg) scale(${1 - index * 0.03})`,
              opacity: 1 - index * 0.14,
              background: `linear-gradient(135deg, ${image.gradient.join(",")})`,
            }}
            aria-hidden={index !== 0}
          >
            <img
              src={image.src}
              alt={index === 0 ? image.alt : ""}
              width="600"
              height="460"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
            <div className={styles.cardTop}>
              <span>({image.index})</span>
              <span className={styles.cornerPlus} aria-hidden="true">
                +
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
