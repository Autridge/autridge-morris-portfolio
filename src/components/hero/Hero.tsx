import React, { useCallback, useEffect, useRef, useState } from "react";
import { animate, createScope, stagger } from "animejs";
import { hero as HERO_CONTENT, isHeroValue } from "./content";
import { usePointerField } from "./usePointerField";
import { MOTION, motionAllowed } from "./motion.config";
import { CursorFollower } from "./CursorFollower";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroName } from "./HeroName";
import { MetalButton } from "../MetalButton";
import { MotionToggle } from "./MotionToggle";
import { PhotoStack } from "./PhotoStack";
import { RegistrationMarks } from "../RegistrationMarks";
import styles from "./Hero.module.css";

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { pointer, rects } = usePointerField(letterRefs, heroRef);
  const [lockedPoint, setLockedPoint] = useState<{ x: number; y: number } | null>(null);
  const entranceRef = useRef<HTMLDivElement | null>(null);
  const entranceScope = useRef<ReturnType<typeof createScope> | null>(null);
  const subheading = HERO_CONTENT.subheadingOptions.find(isHeroValue);
  const cvPath = isHeroValue(HERO_CONTENT.cvUrl) ? HERO_CONTENT.cvUrl : null;

  const onLock = useCallback((point: { x: number; y: number } | null) => setLockedPoint(point), []);

  useEffect(() => {
    const root = entranceRef.current;
    if (!root || !motionAllowed()) return;
    let disposed = false;
    let revealed = false;
    const reveal = () => {
      revealed = true;
      root.querySelectorAll<HTMLElement>("[data-hero-enter]").forEach((target) => {
        target.style.opacity = "1";
        target.style.transform = "none";
      });
    };
    const revealTimeout = window.setTimeout(reveal, 1200);
    const firstImage = root.querySelector<HTMLImageElement>("[data-hero-photo] img");
    const imageReady = firstImage?.decode().catch(() => undefined) ?? Promise.resolve();
    void Promise.all([document.fonts.ready, imageReady]).then(() => {
      if (disposed || revealed || !motionAllowed()) return;
      try {
        entranceScope.current = createScope({ root }).add(() => {
          const targets = root.querySelectorAll("[data-hero-enter]");
          if (targets.length) {
            animate(targets, {
              opacity: [0, 1],
              y: [MOTION.distance.entranceY, 0],
              duration: MOTION.duration.entrance,
              delay: stagger(MOTION.stagger.entrance),
              ease: MOTION.ease.out,
              onComplete: reveal,
            });
          }
        });
      } catch {
        reveal();
      }
    });
    const stopEntrance = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail) return;
      entranceScope.current?.revert();
      entranceScope.current = null;
    };
    window.addEventListener("abm-motion-change", stopEntrance);
    return () => {
      disposed = true;
      window.clearTimeout(revealTimeout);
      window.removeEventListener("abm-motion-change", stopEntrance);
      entranceScope.current?.revert();
      entranceScope.current = null;
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Introduction">
      <HeroBackdrop />
      <CursorFollower
        x={lockedPoint?.x ?? pointer.x}
        y={lockedPoint?.y ?? pointer.y}
        active={pointer.active}
        fine={pointer.fine}
        down={pointer.down}
        locked={Boolean(lockedPoint)}
      />
      <div ref={entranceRef} className={styles.content}>
        <div className={styles.composition}>
          <div className={styles.copy}>
            <span className={`eyebrow ${styles.roleLine}`} data-hero-enter>
              <span className="eyebrow-dot" aria-hidden="true"><span className="eyebrow-dot__plus" /></span>
              {HERO_CONTENT.roleLine}
            </span>
            <div data-hero-enter><HeroName pointer={pointer} onLock={onLock} letterRefs={letterRefs} rects={rects.current} /></div>
            {subheading && <p className={styles.subheading} data-hero-enter>{subheading}</p>}
            <div className={styles.actions} data-hero-enter>
              <MetalButton href="#selected-work-heading" target="_self" intent="primary" trailing="arrow">See the work</MetalButton>
              {cvPath && <MetalButton href={cvPath} intent="secondary" trailing="arrow">Download CV</MetalButton>}
            </div>
          </div>
          <div className={styles.visual}>
            <PhotoStack />
          </div>
        </div>
        <div className={styles.bottomControls}>
          <RegistrationMarks count={4} />
          <MotionToggle />
        </div>
      </div>
    </section>
  );
};
