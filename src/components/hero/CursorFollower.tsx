import React, { useEffect, useRef } from "react";
import { createAnimatable, createScope } from "animejs";
import { MetalSurface } from "../MetalSurface";
import { createMotionSpring, MOTION, motionAllowed } from "./motion.config";
import styles from "./CursorFollower.module.css";

type PointerFollower = { x: number; y: number; active: boolean; fine: boolean; down: boolean; locked: boolean };

export const CursorFollower: React.FC<PointerFollower> = ({ x, y, active, fine, down, locked }) => {
  const root = useRef<HTMLSpanElement>(null);
  const anim = useRef<ReturnType<typeof createAnimatable> | null>(null);
  const scope = useRef<ReturnType<typeof createScope> | null>(null);
  const overControl = useRef(false);
  const current = useRef({ x, y, down, locked });

  useEffect(() => {
    const updateTarget = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      overControl.current = Boolean(target?.closest("a, button, [role='button']"))
        && !Boolean(target?.closest("input, textarea, select"));
    };
    window.addEventListener("pointermove", updateTarget, { passive: true });
    return () => window.removeEventListener("pointermove", updateTarget);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    scope.current = createScope({ root: root.current }).add(() => {
      anim.current = createAnimatable(root.current!, {
        x: { duration: MOTION.duration.micro, ease: createMotionSpring() },
        y: { duration: MOTION.duration.micro, ease: createMotionSpring() },
        scale: { duration: MOTION.duration.micro, ease: MOTION.ease.out },
      });
    });
    return () => {
      scope.current?.revert();
      scope.current = null;
      anim.current = null;
    };
  }, []);

  useEffect(() => {
    current.current = { x, y, down, locked };
    const element = root.current;
    if (!element || !active || !fine) return;
    const scale = down ? 0.88 : locked ? 1.2 : overControl.current ? 1.45 : 1;
    if (motionAllowed() && anim.current) {
      anim.current.x?.(x - 16);
      anim.current.y?.(y - 16);
      anim.current.scale?.(scale);
    } else {
      element.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0) scale(${scale})`;
    }
  }, [x, y, active, fine, down, locked]);

  useEffect(() => {
    const onMotionChange = () => {
      const element = root.current;
      if (!element) return;
      const { x: pointerX, y: pointerY, down: pointerDown, locked: pointerLocked } = current.current;
      const scale = pointerDown ? 0.88 : pointerLocked ? 1.2 : overControl.current ? 1.45 : 1;
      if (!motionAllowed()) {
        Object.values(anim.current?.animations ?? {}).forEach((animation) => animation.pause());
        element.style.transform = `translate3d(${pointerX - 16}px, ${pointerY - 16}px, 0) scale(${scale})`;
      } else {
        anim.current?.x?.(pointerX - 16);
        anim.current?.y?.(pointerY - 16);
        anim.current?.scale?.(scale);
      }
    };
    window.addEventListener("abm-motion-change", onMotionChange);
    return () => window.removeEventListener("abm-motion-change", onMotionChange);
  }, []);

  if (!active || !fine) return null;
  return (
    <span ref={root} className={styles.cursor} aria-hidden="true">
      <MetalSurface variant="circle" strength={1.1} disableGlow>
        <span className={styles.metalRing} />
      </MetalSurface>
      <span className={`${styles.centerDot} ${locked ? styles.centerDotVisible : ""}`} />
      <span className={styles.pulse} />
    </span>
  );
};
