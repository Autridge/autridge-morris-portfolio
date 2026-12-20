import React, { useCallback, useEffect, useRef } from "react";
import { animate, createAnimatable, createScope, stagger } from "animejs";
import { hero } from "./content";
import { createMotionSpring, MOTION, motionAllowed } from "./motion.config";
import { HERO_METAL } from "./hero.tokens";
import styles from "./HeroName.module.css";

const LINES = ["Autridge", "B. Morris"] as const;
const RADAR_PAD = 36;
const DEFAULT_LETTER_LIFT = 6;
const LONG_TASK_GRACE_MS = 3000;
const LONG_TASK_STRIKES_LIMIT = 3;

type Pointer = {
  x: number;
  y: number;
  active: boolean;
  fine: boolean;
  lockedIndex: number | null;
  nearbyIndex: number | null;
};
type Animatable = ReturnType<typeof createAnimatable>;

export const HeroName: React.FC<{
  pointer: Pointer;
  letterRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  rects: DOMRect[];
}> = ({ pointer, letterRefs, rects }) => {
  const root = useRef<HTMLHeadingElement>(null);
  const headingRectRef = useRef<DOMRect | null>(null);
  const glyphAnim = useRef<Array<Animatable | null>>([]);
  const metalAnim = useRef<Array<Animatable | null>>([]);
  const glowAnim = useRef<Array<Animatable | null>>([]);
  const metalRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reticleRef = useRef<HTMLSpanElement>(null);
  const pingRef = useRef<HTMLSpanElement>(null);
  const pingInitialized = useRef(false);
  const pingAnim = useRef<Animatable | null>(null);
  const scope = useRef<ReturnType<typeof createScope> | null>(null);
  const fontReady = useRef(false);
  const inView = useRef(true);
  const pointerActiveRef = useRef(false);
  const degraded = useRef(false);
  const wavePlayed = useRef(false);
  const rippleAnimations = useRef<Array<ReturnType<typeof animate>>>([]);
  const touchAnimations = useRef<Array<ReturnType<typeof animate>>>([]);

  const maxLift =
    (MOTION.distance as { letterLift?: number }).letterLift ??
    DEFAULT_LETTER_LIFT;

  const setGlyph = useCallback(
    (index: number, weight: number, tilt: number, liftY = 0) => {
      const glyph = letterRefs.current[index];
      if (!glyph) return;
      glyph.style.setProperty("--wght", String(weight));
      glyphAnim.current[index]?.rotate?.(tilt, 0);
      glyphAnim.current[index]?.y?.(liftY, 0);
      if (tilt === 0 && liftY === 0) {
        glyph.style.rotate = "";
        glyph.style.transform = "";
      }
    },
    [letterRefs],
  );

  const setMetal = useCallback(
    (index: number, opacity: number, glowOpacity: number) => {
      const metalEl = metalRefs.current[index];
      const glowEl = glowRefs.current[index];
      if (metalEl) metalEl.style.opacity = String(opacity);
      if (glowEl) glowEl.style.opacity = String(glowOpacity);
    },
    [],
  );

  const resetRadarVisuals = useCallback(() => {
    const heading = root.current;
    if (heading) {
      heading.dataset.radarActive = "false";
      heading.dataset.radarLocked = "false";
    }
    pingInitialized.current = false;
    letterRefs.current.forEach((glyph, index) => {
      if (!glyph) return;
      delete glyph.dataset.locked;
      glyphAnim.current[index]?.["--p"]?.(0);
      glyphAnim.current[index]?.y?.(0);
      glyph.style.setProperty("--p", "0%");
      if (degraded.current || !motionAllowed()) {
        glyph.style.transform = "";
      }
    });
  }, [letterRefs]);

  // Smooth radial falloff preserving distinct mid-tone and lift steps on neighbors
  const proximity = useCallback((distance: number) => {
    const linear = Math.max(0, 1 - distance / MOTION.threshold.radar);
    return Math.pow(linear, 1.6);
  }, []);

  useEffect(() => {
    const heading = root.current;
    if (!heading) return;
    let disposed = false;
    let measureFrame = 0;

    const updateHeadingRect = () => {
      if (disposed) return;
      headingRectRef.current = heading.getBoundingClientRect();
    };

    const measure = () => {
      if (disposed) return;
      const glyphs = letterRefs.current.filter(
        (glyph): glyph is HTMLSpanElement => Boolean(glyph),
      );
      if (fontReady.current) {
        glyphs.forEach((glyph) => {
          const prior = glyph.style.getPropertyValue("--wght");
          glyph.style.removeProperty("--glyph-width");
          glyph.style.setProperty("--wght", String(MOTION.weight.peak));
          const box = glyph.getBoundingClientRect();
          glyph.style.setProperty(
            "--glyph-width",
            `${Math.ceil(box.width * 100) / 100}px`,
          );
          glyph.style.setProperty(
            "--wght",
            prior || String(MOTION.weight.resting),
          );
        });
      }
      const headingRect = heading.getBoundingClientRect();
      headingRectRef.current = headingRect;
      heading.style.setProperty("--metal-width", `${headingRect.width}px`);
      heading.style.setProperty("--metal-height", `${headingRect.height}px`);
      glyphs.forEach((glyph) => {
        const box = glyph.getBoundingClientRect();
        glyph.style.setProperty(
          "--metal-x",
          `${headingRect.left - box.left}px`,
        );
        glyph.style.setProperty("--metal-y", `${headingRect.top - box.top}px`);
      });
      if (fontReady.current) heading.dataset.weightReady = "true";
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    };

    let scrollFrame = 0;
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(updateHeadingRect);
    };

    updateHeadingRect();

    scope.current = createScope({ root: heading }).add(() => {
      glyphAnim.current = letterRefs.current.map((glyph) => {
        if (!glyph) return null;
        return createAnimatable(glyph, {
          "--wght": {
            duration: MOTION.duration.micro,
            ease: createMotionSpring(),
          },
          "--p": {
            duration: MOTION.duration.feedback,
            ease: createMotionSpring(),
            unit: "%",
          },
          y: { duration: MOTION.duration.micro, ease: createMotionSpring() },
          rotate: {
            duration: MOTION.duration.micro,
            ease: createMotionSpring(),
          },
        });
      });
      if (pingRef.current) {
        pingAnim.current = createAnimatable(pingRef.current, {
          x: {
            duration: MOTION.duration.radarTrail,
            ease: createMotionSpring(),
          },
          y: {
            duration: MOTION.duration.radarTrail,
            ease: createMotionSpring(),
          },
        });
      }
      metalAnim.current = metalRefs.current.map((el) =>
        el
          ? createAnimatable(el, {
              opacity: {
                duration: MOTION.duration.micro,
                ease: createMotionSpring(),
              },
            })
          : null,
      );
      glowAnim.current = glowRefs.current.map((el) =>
        el
          ? createAnimatable(el, {
              opacity: {
                duration: MOTION.duration.micro,
                ease: createMotionSpring(),
              },
            })
          : null,
      );
    });

    const playTouchWave = () => {
      if (
        !fontReady.current ||
        !inView.current ||
        !matchMedia("(pointer: coarse)").matches ||
        !motionAllowed() ||
        wavePlayed.current
      ) {
        return;
      }
      wavePlayed.current = true;
      const glyphs = letterRefs.current.filter(
        (item): item is HTMLSpanElement => Boolean(item),
      );
      const metal = metalRefs.current.filter((item): item is HTMLSpanElement =>
        Boolean(item),
      );
      const glow = glowRefs.current.filter((item): item is HTMLSpanElement =>
        Boolean(item),
      );
      touchAnimations.current = [
        animate(glyphs, {
          "--wght": [
            MOTION.weight.resting,
            MOTION.weight.peak,
            MOTION.weight.resting,
          ],
          y: [0, -maxLift, 0],
          rotate: [0, MOTION.distance.letterTilt, 0],
          duration: MOTION.duration.touchWave,
          delay: stagger(MOTION.stagger.touchWave),
          ease: MOTION.ease.linear,
        }),
        animate(metal, {
          opacity: [0, 1, 0],
          duration: MOTION.duration.touchWave,
          delay: stagger(MOTION.stagger.touchWave),
          ease: MOTION.ease.linear,
        }),
        animate(glow, {
          opacity: [0, MOTION.opacity.glow, 0],
          duration: MOTION.duration.touchWave,
          delay: stagger(MOTION.stagger.touchWave),
          ease: MOTION.ease.linear,
        }),
      ];
    };

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(heading);
    letterRefs.current.forEach(
      (glyph) => glyph && resizeObserver.observe(glyph),
    );
    window.addEventListener("scroll", onScroll, { passive: true });
    document.fonts.addEventListener("loadingdone", scheduleMeasure);

    const visibleObserver = new IntersectionObserver(
      ([entry]) => {
        inView.current = Boolean(entry?.isIntersecting);
        if (!inView.current) {
          resetRadarVisuals();
          [
            ...glyphAnim.current,
            pingAnim.current,
            ...metalAnim.current,
            ...glowAnim.current,
          ].forEach((item) =>
            Object.values(item?.animations ?? {}).forEach((animation) =>
              animation.pause(),
            ),
          );
          [...touchAnimations.current, ...rippleAnimations.current].forEach(
            (animation) => animation.pause(),
          );
          letterRefs.current.forEach((_, index) =>
            setGlyph(index, MOTION.weight.resting, 0, 0),
          );
          metalRefs.current.forEach((_, index) => setMetal(index, 0, 0));
          return;
        }
        updateHeadingRect();
        touchAnimations.current.forEach((animation) => animation.play());
        playTouchWave();
      },
      { threshold: 0.12 },
    );
    visibleObserver.observe(heading);

    const mountedAt = performance.now();
    let longTaskStrikes = 0;
    let longTaskObserver: PerformanceObserver | null = null;
    try {
      if (PerformanceObserver.supportedEntryTypes.includes("longtask")) {
        longTaskObserver = new PerformanceObserver((entries) => {
          if (
            performance.now() - mountedAt < LONG_TASK_GRACE_MS ||
            !pointerActiveRef.current
          ) {
            return;
          }
          const slow = entries
            .getEntries()
            .filter(
              (entry) => entry.duration > MOTION.threshold.longTaskMs,
            ).length;
          if (!slow) return;
          longTaskStrikes += slow;
          if (longTaskStrikes < LONG_TASK_STRIKES_LIMIT) return;
          degraded.current = true;
          heading.dataset.weightMode = "discrete";
          [
            ...glyphAnim.current,
            pingAnim.current,
            ...metalAnim.current,
            ...glowAnim.current,
          ].forEach((item) => item?.revert());
        });
        longTaskObserver.observe({ entryTypes: ["longtask"] });
      }
    } catch {
      /* Long-task observation is optional. */
    }

    void document.fonts
      .load('900 16px "Inter"')
      .then((faces) => {
        if (disposed) return;
        fontReady.current =
          faces.length > 0 &&
          CSS.supports("font-variation-settings", '"wght" 900');
        heading.dataset.weightReady = fontReady.current ? "true" : "false";
        scheduleMeasure();
        playTouchWave();
      })
      .catch(() => {
        if (!disposed) {
          heading.dataset.weightReady = "false";
          scheduleMeasure();
        }
      });

    const updatePlayback = (event?: Event) => {
      const allowed = motionAllowed();
      heading.dataset.motion = allowed ? "on" : "off";
      const shouldPause = document.hidden || !inView.current || !allowed;
      if (event && (document.hidden || !allowed)) {
        resetRadarVisuals();
        letterRefs.current.forEach((_, index) =>
          setGlyph(index, MOTION.weight.resting, 0, 0),
        );
        metalRefs.current.forEach((_, index) => setMetal(index, 0, 0));
        rippleAnimations.current.forEach((animation) => animation.pause());
        touchAnimations.current.forEach((animation) => animation.pause());
      }
      [
        ...glyphAnim.current,
        pingAnim.current,
        ...metalAnim.current,
        ...glowAnim.current,
      ].forEach((item) =>
        Object.values(item?.animations ?? {}).forEach((animation) =>
          shouldPause ? animation.pause() : animation.play(),
        ),
      );
      [...touchAnimations.current, ...rippleAnimations.current].forEach(
        (animation) => (shouldPause ? animation.pause() : animation.play()),
      );
    };

    heading.dataset.motion = motionAllowed() ? "on" : "off";
    window.addEventListener("abm-motion-change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);

    return () => {
      disposed = true;
      cancelAnimationFrame(measureFrame);
      cancelAnimationFrame(scrollFrame);
      resizeObserver.disconnect();
      visibleObserver.disconnect();
      longTaskObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.fonts.removeEventListener("loadingdone", scheduleMeasure);
      window.removeEventListener("abm-motion-change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      rippleAnimations.current.forEach((animation) => animation.cancel());
      touchAnimations.current.forEach((animation) => animation.cancel());
      scope.current?.revert();
      scope.current = null;
      glyphAnim.current = [];
      pingAnim.current = null;
      metalAnim.current = [];
      glowAnim.current = [];
    };
  }, [letterRefs, maxLift, resetRadarVisuals, setGlyph, setMetal]);

  useEffect(() => {
    const heading = root.current;
    if (!heading || !inView.current) return;

    const headingRect =
      headingRectRef.current ?? heading.getBoundingClientRect();
    headingRectRef.current = headingRect;

    pointerActiveRef.current = pointer.active && pointer.fine;
    const allowed = motionAllowed();
    const animateHover = allowed && !degraded.current && !document.hidden;
    const withinPad =
      pointer.active &&
      pointer.fine &&
      pointer.x >= headingRect.left - RADAR_PAD &&
      pointer.x <= headingRect.right + RADAR_PAD &&
      pointer.y >= headingRect.top - RADAR_PAD &&
      pointer.y <= headingRect.bottom + RADAR_PAD;

    const localX = pointer.x - headingRect.left;
    const localY = pointer.y - headingRect.top;

    let lockedGlyphIndex: number | null = null;
    if (pointer.active && pointer.fine) {
      for (let i = 0; i < rects.length; i++) {
        const box = rects[i];
        if (!box) continue;
        if (
          pointer.x >= box.left &&
          pointer.x <= box.right &&
          pointer.y >= box.top &&
          pointer.y <= box.bottom
        ) {
          lockedGlyphIndex = i;
          break;
        }
      }
    }

    const showReticle = withinPad && allowed;
    heading.dataset.radarActive = showReticle ? "true" : "false";
    heading.dataset.radarLocked = lockedGlyphIndex !== null ? "true" : "false";

    if (showReticle) {
      if (reticleRef.current) {
        const scale = lockedGlyphIndex !== null ? 1.15 : 1;
        reticleRef.current.style.transform = `translate3d(${localX}px, ${localY}px, 0) scale(${scale})`;
      }
      if (pingRef.current) {
        if (!pingInitialized.current || !animateHover) {
          pingAnim.current?.x?.(localX, 0);
          pingAnim.current?.y?.(localY, 0);
          if (!animateHover) {
            pingRef.current.style.transform = `translate3d(${localX}px, ${localY}px, 0)`;
          }
          pingInitialized.current = true;
        } else {
          pingAnim.current?.x?.(localX);
          pingAnim.current?.y?.(localY);
        }
      }
    } else {
      pingInitialized.current = false;
    }

    letterRefs.current.forEach((glyph, index) => {
      const box = rects[index];
      if (!glyph || !box) return;

      const isLocked = lockedGlyphIndex === index;
      if (isLocked) {
        glyph.dataset.locked = "true";
      } else {
        delete glyph.dataset.locked;
      }

      let p = 0;
      if (pointer.active && pointer.fine) {
        if (isLocked) {
          p = 1;
        } else {
          const distance = Math.hypot(
            pointer.x - (box.left + box.width / 2),
            pointer.y - (box.top + box.height / 2),
          );
          p = distance < MOTION.threshold.radar ? proximity(distance) : 0;
        }
      }

      if (animateHover) {
        const weight =
          MOTION.weight.resting +
          (MOTION.weight.peak - MOTION.weight.resting) * p;
        glyphAnim.current[index]?.["--wght"]?.(weight);
        glyphAnim.current[index]?.["--p"]?.(p * 100);
        glyphAnim.current[index]?.y?.(-p * maxLift);
      } else {
        const weight =
          MOTION.weight.resting +
          (MOTION.weight.peak - MOTION.weight.resting) * p;
        glyph.style.setProperty("--wght", String(weight));
        glyph.style.setProperty("--p", `${p * 100}%`);
        if (allowed && !document.hidden) {
          glyph.style.transform =
            p > 0.001
              ? `translate3d(0, ${(-p * maxLift).toFixed(2)}px, 0)`
              : "";
        } else {
          glyphAnim.current[index]?.y?.(0, 0);
          glyph.style.transform = "";
        }
      }
    });
  }, [pointer, rects, letterRefs, maxLift, proximity]);

  const rippleFrom = (pressedIndex: number) => {
    if (
      !fontReady.current ||
      !motionAllowed() ||
      degraded.current ||
      !inView.current
    )
      return;
    rippleAnimations.current.forEach((animation) => animation.cancel());
    touchAnimations.current.forEach((animation) => animation.cancel());
    const glyphs = letterRefs.current.filter((item): item is HTMLSpanElement =>
      Boolean(item),
    );
    const metal = metalRefs.current.filter((item): item is HTMLSpanElement =>
      Boolean(item),
    );
    const glow = glowRefs.current.filter((item): item is HTMLSpanElement =>
      Boolean(item),
    );
    const staggerConfig = stagger(MOTION.stagger.ripple, {
      from: pressedIndex,
    });
    rippleAnimations.current = [
      animate(glyphs, {
        "--wght": [
          { to: MOTION.weight.peak, duration: MOTION.duration.ripplePeak },
          { to: MOTION.weight.resting, duration: MOTION.duration.rippleSettle },
        ],
        y: [
          { to: -(maxLift + 3), duration: MOTION.duration.ripplePeak },
          { to: 0, duration: MOTION.duration.rippleSettle },
        ],
        rotate: [
          {
            to: MOTION.distance.letterTilt,
            duration: MOTION.duration.ripplePeak,
          },
          { to: 0, duration: MOTION.duration.rippleSettle },
        ],
        delay: staggerConfig,
        ease: MOTION.ease.out,
      }),
      animate(metal, {
        opacity: [
          { to: 1, duration: MOTION.duration.ripplePeak },
          { to: 0, duration: MOTION.duration.rippleSettle },
        ],
        delay: staggerConfig,
        ease: MOTION.ease.out,
      }),
      animate(glow, {
        opacity: [
          { to: MOTION.opacity.glow, duration: MOTION.duration.ripplePeak },
          { to: 0, duration: MOTION.duration.rippleSettle },
        ],
        delay: staggerConfig,
        ease: MOTION.ease.out,
      }),
    ];
  };

  const tokenStyle = {
    "--hero-metal-dark": HERO_METAL.darkGradient,
    "--hero-metal-light": HERO_METAL.lightGradient,
    "--hero-metal-glow-dark": HERO_METAL.darkGlow,
    "--hero-metal-glow-light": HERO_METAL.lightGlow,
  } as React.CSSProperties;

  let glyphIndex = 0;
  return (
    <h1
      ref={root}
      className={styles.name}
      aria-label={hero.name}
      style={tokenStyle}
    >
      <span ref={pingRef} className={styles.radarPing} aria-hidden="true" />
      {LINES.map((line) => (
        <span className={styles.line} aria-hidden="true" key={line}>
          {line.split("").map((character) => {
            const index = glyphIndex++;
            const displayChar = character === " " ? "\u00a0" : character;
            return (
              <span
                key={index}
                ref={(el) => {
                  letterRefs.current[index] = el;
                }}
                className={styles.glyph}
                onPointerDown={(event) => {
                  if (event.button === 0) rippleFrom(index);
                }}
              >
                {displayChar}
                <span
                  ref={(el) => {
                    metalRefs.current[index] = el;
                  }}
                  className={styles.metalOverlay}
                  aria-hidden="true"
                >
                  {displayChar}
                </span>
                <span
                  ref={(el) => {
                    glowRefs.current[index] = el;
                  }}
                  className={styles.metalGlow}
                  aria-hidden="true"
                >
                  {displayChar}
                </span>
              </span>
            );
          })}
        </span>
      ))}
      <span
        ref={reticleRef}
        className={styles.radarReticle}
        aria-hidden="true"
      />
    </h1>
  );
};
