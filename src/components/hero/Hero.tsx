import React, { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { SITE_CONFIG } from "../../data/content";
import { motionAllowed } from "./motion.config";
import { HeroName } from "./HeroName";
import { MotionToggle } from "./MotionToggle";
import { MetalButton } from "../MetalButton";
import styles from "./Hero.module.css";

export const Hero: React.FC = () => {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || !motionAllowed()) return;
    const targets = node.querySelectorAll<HTMLElement>("[data-hero-enter]");
    const portrait = node.querySelector<HTMLElement>("[data-hero-visual]");
    animate(targets, {
      opacity: [0, 1],
      y: [16, 0],
      duration: 500,
      delay: stagger(50),
      ease: "out(4)",
    });
    if (portrait) {
      animate(portrait, {
        opacity: [0, 1],
        duration: 680,
        ease: "out(3)",
      });
    }
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className={styles.hero}
      aria-label="Introduction"
    >
      <div className={styles.content}>
        <div className={styles.utility}>
          <span>Software Engineer + Graphic Designer</span>
          <span>{SITE_CONFIG.availability.location}</span>
        </div>
        <div className={styles.copy}>
          <div data-hero-enter>
            <HeroName />
          </div>
          <div
            className={styles.headlineRule}
            aria-hidden="true"
            data-hero-enter
          />
          <p className={styles.subheading} data-hero-enter>
            I ship backend-first software, shape the
            <br className={styles.desktopBreak} /> interface, and polish with
            design.
          </p>
          <div className={styles.ctaWrap} data-hero-enter>
            <MetalButton to="/#work" intent="primary" trailing="arrow">
              See the work
            </MetalButton>
          </div>
        </div>
        <div className={styles.visual} data-hero-visual>
          <img
            src="/images/hero-3.jpeg"
            alt={`${SITE_CONFIG.fullName} portrait`}
            loading="eager"
            decoding="async"
            {...({
              fetchpriority: "high",
            } as React.ImgHTMLAttributes<HTMLImageElement>)}
          />
        </div>
        <div className={styles.bottomControls}>
          <span className={styles.status}>
            {SITE_CONFIG.availability.badge}
          </span>
          <span className={styles.motionControl}>
            <MotionToggle />
          </span>
        </div>
      </div>
    </section>
  );
};
