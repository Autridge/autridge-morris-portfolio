import React, { useCallback, useEffect, useRef } from "react";
import { animate, createAnimatable, createScope, stagger } from "animejs";
import { hero } from "./content";
import { createMotionSpring, MOTION, motionAllowed } from "./motion.config";
import { HERO_METAL } from "./hero.tokens";
import styles from "./HeroName.module.css";

const LINES = ["Autridge", "B. Morris"] as const;
type Pointer = { x: number; y: number; active: boolean; fine: boolean; down: boolean; lockedIndex: number | null; nearbyIndex: number | null };
type Animatable = ReturnType<typeof createAnimatable>;

export const HeroName: React.FC<{
  pointer: Pointer;
  letterRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  rects: DOMRect[];
  onLock?: (point: { x: number; y: number } | null) => void;
}> = ({ pointer, letterRefs, rects, onLock }) => {
  const root = useRef<HTMLHeadingElement>(null);
  const glyphAnim = useRef<Array<Animatable | null>>([]);
  const metalAnim = useRef<Array<Animatable | null>>([]);
  const glowAnim = useRef<Array<Animatable | null>>([]);
  const metalRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const scope = useRef<ReturnType<typeof createScope> | null>(null);
  const fontReady = useRef(false);
  const inView = useRef(false);
  const degraded = useRef(false);
  const wavePlayed = useRef(false);
  const rippleAnimations = useRef<Array<ReturnType<typeof animate>>>([]);
  const touchAnimations = useRef<Array<ReturnType<typeof animate>>>([]);

  const setGlyph = useCallback((index: number, weight: number, tilt: number) => {
    const glyph = letterRefs.current[index];
    if (!glyph) return;
    glyph.style.setProperty("--wght", String(weight));
    glyph.style.rotate = `${tilt}deg`;
  }, [letterRefs]);

  const setMetal = useCallback((index: number, opacity: number, glowOpacity: number) => {
    if (metalRefs.current[index]) metalRefs.current[index]!.style.opacity = String(opacity);
    if (glowRefs.current[index]) glowRefs.current[index]!.style.opacity = String(glowOpacity);
  }, []);

  const proximity = useCallback((distance: number) => {
    const p = Math.max(0, 1 - distance / MOTION.threshold.letter);
    return p * p;
  }, []);

  useEffect(() => {
    const heading = root.current;
    if (!heading) return;
    let disposed = false;
    let measureFrame = 0;

    const measure = () => {
      if (!fontReady.current || disposed) return;
      const glyphs = letterRefs.current.filter((glyph): glyph is HTMLSpanElement => Boolean(glyph));
      glyphs.forEach((glyph) => {
        if (!glyph) return;
        const prior = glyph.style.getPropertyValue("--wght");
        glyph.style.removeProperty("--glyph-width");
        glyph.style.setProperty("--wght", String(MOTION.weight.peak));
        const box = glyph.getBoundingClientRect();
        glyph.style.setProperty("--glyph-width", `${Math.ceil(box.width * 100) / 100}px`);
        glyph.style.setProperty("--wght", prior || String(MOTION.weight.resting));
      });
      const headingRect = heading.getBoundingClientRect();
      heading.style.setProperty("--metal-width", `${headingRect.width}px`);
      heading.style.setProperty("--metal-height", `${headingRect.height}px`);
      glyphs.forEach((glyph) => {
        const box = glyph.getBoundingClientRect();
        glyph.style.setProperty("--metal-x", `${headingRect.left - box.left}px`);
        glyph.style.setProperty("--metal-y", `${headingRect.top - box.top}px`);
      });
      heading.dataset.weightReady = "true";
    };
    const scheduleMeasure = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    };

    scope.current = createScope({ root: heading }).add(() => {
      glyphAnim.current = letterRefs.current.map((glyph) => glyph ? createAnimatable(glyph, {
        "--wght": { duration: MOTION.duration.micro, ease: createMotionSpring() },
        rotate: { duration: MOTION.duration.micro, ease: createMotionSpring() },
      }) : null);
      metalAnim.current = metalRefs.current.map((el) => el ? createAnimatable(el, { opacity: { duration: MOTION.duration.micro, ease: createMotionSpring() } }) : null);
      glowAnim.current = glowRefs.current.map((el) => el ? createAnimatable(el, { opacity: { duration: MOTION.duration.micro, ease: createMotionSpring() } }) : null);
    });

    const playTouchWave = () => {
      if (!fontReady.current || !inView.current || !matchMedia("(pointer: coarse)").matches || !motionAllowed() || wavePlayed.current) return;
      wavePlayed.current = true;
      const glyphs = letterRefs.current.filter((item): item is HTMLSpanElement => Boolean(item));
      const metal = metalRefs.current.filter((item): item is HTMLSpanElement => Boolean(item));
      const glow = glowRefs.current.filter((item): item is HTMLSpanElement => Boolean(item));
      touchAnimations.current = [
        animate(glyphs, { "--wght": [MOTION.weight.resting, MOTION.weight.peak, MOTION.weight.resting], rotate: [0, MOTION.distance.letterTilt, 0], duration: MOTION.duration.touchWave, delay: stagger(MOTION.stagger.touchWave), ease: MOTION.ease.linear }),
        animate(metal, { opacity: [0, 1, 0], duration: MOTION.duration.touchWave, delay: stagger(MOTION.stagger.touchWave), ease: MOTION.ease.linear }),
        animate(glow, { opacity: [0, MOTION.opacity.glow, 0], duration: MOTION.duration.touchWave, delay: stagger(MOTION.stagger.touchWave), ease: MOTION.ease.linear }),
      ];
    };

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(heading);
    letterRefs.current.forEach((glyph) => glyph && resizeObserver.observe(glyph));
    document.fonts.addEventListener("loadingdone", scheduleMeasure);
    const visibleObserver = new IntersectionObserver(([entry]) => {
      inView.current = Boolean(entry?.isIntersecting);
      if (!inView.current) {
        [...glyphAnim.current, ...metalAnim.current, ...glowAnim.current].forEach((item) => Object.values(item?.animations ?? {}).forEach((animation) => animation.pause()));
        [...touchAnimations.current, ...rippleAnimations.current].forEach((animation) => animation.pause());
        letterRefs.current.forEach((_, index) => setGlyph(index, MOTION.weight.resting, 0));
        metalRefs.current.forEach((_, index) => setMetal(index, 0, 0));
        return;
      }
      [...touchAnimations.current].forEach((animation) => animation.play());
      playTouchWave();
    }, { threshold: 0.12 });
    visibleObserver.observe(heading);

    let longTaskObserver: PerformanceObserver | null = null;
    try {
      if (PerformanceObserver.supportedEntryTypes.includes("longtask")) {
        longTaskObserver = new PerformanceObserver((entries) => {
          if (!entries.getEntries().some((entry) => entry.duration > MOTION.threshold.longTaskMs)) return;
          degraded.current = true;
          heading.dataset.weightMode = "discrete";
          [...glyphAnim.current, ...metalAnim.current, ...glowAnim.current].forEach((item) => item?.revert());
        });
        longTaskObserver.observe({ entryTypes: ["longtask"] });
      }
    } catch { /* Long-task observation is optional. */ }

    void document.fonts.load('900 16px "Inter"').then((faces) => {
      if (disposed) return;
      fontReady.current = faces.length > 0 && CSS.supports("font-variation-settings", '"wght" 900');
      heading.dataset.weightReady = fontReady.current ? "true" : "false";
      scheduleMeasure();
      playTouchWave();
    }).catch(() => { if (!disposed) heading.dataset.weightReady = "false"; });

    const updatePlayback = (event?: Event) => {
      const shouldPause = document.hidden || !inView.current || !motionAllowed();
      if (event && (document.hidden || !motionAllowed())) {
        letterRefs.current.forEach((_, index) => setGlyph(index, MOTION.weight.resting, 0));
        metalRefs.current.forEach((_, index) => setMetal(index, 0, 0));
        rippleAnimations.current.forEach((animation) => animation.pause());
        touchAnimations.current.forEach((animation) => animation.pause());
      }
      [...glyphAnim.current, ...metalAnim.current, ...glowAnim.current].forEach((item) => Object.values(item?.animations ?? {}).forEach((animation) => shouldPause ? animation.pause() : animation.play()));
      [...touchAnimations.current, ...rippleAnimations.current].forEach((animation) => shouldPause ? animation.pause() : animation.play());
    };
    window.addEventListener("abm-motion-change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      disposed = true;
      cancelAnimationFrame(measureFrame);
      resizeObserver.disconnect();
      visibleObserver.disconnect();
      longTaskObserver?.disconnect();
      document.fonts.removeEventListener("loadingdone", scheduleMeasure);
      window.removeEventListener("abm-motion-change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      scope.current?.revert();
      scope.current = null;
      glyphAnim.current = [];
      metalAnim.current = [];
      glowAnim.current = [];
    };
  }, [letterRefs, setGlyph, setMetal]);

  useEffect(() => {
    const heading = root.current;
    if (!heading || !fontReady.current || !inView.current) return;
    const locked = pointer.lockedIndex;
    const lockedRect = locked === null ? null : rects[locked];
    onLock?.(lockedRect ? { x: lockedRect.left + lockedRect.width / 2, y: lockedRect.top + lockedRect.height / 2 } : null);
    const animateHover = motionAllowed() && !degraded.current && !document.hidden;

    letterRefs.current.forEach((glyph, index) => {
      const box = rects[index];
      if (!glyph || !box) return;
      const distance = pointer.active ? Math.hypot(pointer.x - (box.left + box.width / 2), pointer.y - (box.top + box.height / 2)) : Infinity;
      const p = pointer.active && pointer.fine && distance < MOTION.threshold.letter ? proximity(distance) : 0;
      const weight = MOTION.weight.resting + (MOTION.weight.peak - MOTION.weight.resting) * p;
      const direction = pointer.x <= box.left + box.width / 2 ? 1 : -1;
      const tilt = p * MOTION.distance.letterTilt * direction;
      if (animateHover) {
        glyphAnim.current[index]?.["--wght"]?.(weight);
        glyphAnim.current[index]?.rotate?.(tilt);
        metalAnim.current[index]?.opacity?.(p);
        glowAnim.current[index]?.opacity?.(p * MOTION.opacity.glow);
      } else {
        const step = weight >= MOTION.weight.resting + 200 ? MOTION.weight.peak : weight > MOTION.weight.resting + 60 ? MOTION.weight.medium : MOTION.weight.resting;
        setGlyph(index, animateHover ? weight : pointer.fine && p ? step : MOTION.weight.resting, 0);
        setMetal(index, pointer.lockedIndex === index ? 1 : 0, 0);
      }
    });
  }, [pointer, rects, letterRefs, onLock, proximity, setGlyph, setMetal]);

  const rippleFrom = (pressedIndex: number) => {
    if (!fontReady.current || !motionAllowed() || degraded.current || !inView.current) return;
    rippleAnimations.current.forEach((animation) => animation.cancel());
    touchAnimations.current.forEach((animation) => animation.cancel());
    const glyphs = letterRefs.current.filter((item): item is HTMLSpanElement => Boolean(item));
    const metal = metalRefs.current.filter((item): item is HTMLSpanElement => Boolean(item));
    const glow = glowRefs.current.filter((item): item is HTMLSpanElement => Boolean(item));
    const staggerConfig = stagger(MOTION.stagger.ripple, { from: pressedIndex });
    rippleAnimations.current = [
      animate(glyphs, { "--wght": [{ to: MOTION.weight.peak, duration: MOTION.duration.ripplePeak }, { to: MOTION.weight.resting, duration: MOTION.duration.rippleSettle }], rotate: [{ to: MOTION.distance.letterTilt, duration: MOTION.duration.ripplePeak }, { to: 0, duration: MOTION.duration.rippleSettle }], delay: staggerConfig, ease: MOTION.ease.out }),
      animate(metal, { opacity: [{ to: 1, duration: MOTION.duration.ripplePeak }, { to: 0, duration: MOTION.duration.rippleSettle }], delay: staggerConfig, ease: MOTION.ease.out }),
      animate(glow, { opacity: [{ to: MOTION.opacity.glow, duration: MOTION.duration.ripplePeak }, { to: 0, duration: MOTION.duration.rippleSettle }], delay: staggerConfig, ease: MOTION.ease.out }),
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
    <h1 ref={root} className={styles.name} aria-label={hero.name} style={tokenStyle}>
      {LINES.map((line) => <span className={styles.line} aria-hidden="true" key={line}>
        {line.split("").map((character) => {
          const index = glyphIndex++;
          return <span key={index} ref={(el) => { letterRefs.current[index] = el; }} className={styles.glyph} onPointerDown={(event) => { if (event.button === 0) rippleFrom(index); }}>
            {character === " " ? "\u00a0" : character}
            <span ref={(el) => { metalRefs.current[index] = el; }} className={styles.metalOverlay} aria-hidden="true">{character === " " ? "\u00a0" : character}</span>
            <span ref={(el) => { glowRefs.current[index] = el; }} className={styles.metalGlow} aria-hidden="true">{character === " " ? "\u00a0" : character}</span>
          </span>;
        })}
      </span>)}
    </h1>
  );
};
