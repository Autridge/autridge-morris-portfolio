import { useEffect, useRef, useState } from "react";
import { MOTION } from "./motion.config";

export interface PointerField {
  x: number; y: number; active: boolean; fine: boolean; down: boolean;
  lockedIndex: number | null; nearbyIndex: number | null;
}

export function usePointerField(
  lettersRef: React.MutableRefObject<(HTMLSpanElement | null)[]>,
  rootRef: React.MutableRefObject<HTMLElement | null>,
) {
  const rects = useRef<DOMRect[]>([]);
  const region = useRef<DOMRect>({ left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 } as DOMRect);
  const [pointer, setPointer] = useState<PointerField>({ x: -1, y: -1, active: false, fine: false, down: false, lockedIndex: null, nearbyIndex: null });
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine)");
    let raf = 0;
    const measure = () => {
      rects.current = lettersRef.current.map((el) => el?.getBoundingClientRect() ?? new DOMRect());
      if (rootRef.current) region.current = rootRef.current.getBoundingClientRect();
    };
    const onMove = (event: PointerEvent) => {
      if (event.clientX < region.current.left || event.clientX > region.current.right || event.clientY < region.current.top || event.clientY > region.current.bottom) {
        setPointer((p) => p.active ? { ...p, active: false, down: false, lockedIndex: null, nearbyIndex: null } : p);
        return;
      }
      if (raf) cancelAnimationFrame(raf);
      const { clientX: x, clientY: y } = event;
      raf = requestAnimationFrame(() => {
        let closest: number | null = null; let nearest = Infinity; let locked: number | null = null;
        rects.current.forEach((r, i) => {
          const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
          if (d < nearest) { nearest = d; closest = i; }
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) locked = i;
        });
        setPointer({ x, y, active: true, fine: media.matches, down: event.buttons > 0, lockedIndex: locked, nearbyIndex: nearest < MOTION.threshold.letter ? closest : null });
      });
    };
    const leave = () => setPointer((p) => ({ ...p, active: false, down: false, lockedIndex: null, nearbyIndex: null }));
    measure();
    const observer = new ResizeObserver(measure);
    if (rootRef.current) observer.observe(rootRef.current);
    lettersRef.current.forEach((el) => el && observer.observe(el));
    window.addEventListener("resize", measure); window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true }); window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("pointerup", onMove, { passive: true }); window.addEventListener("blur", leave);
    return () => { if (raf) cancelAnimationFrame(raf); observer.disconnect(); window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onMove); window.removeEventListener("pointerup", onMove); window.removeEventListener("blur", leave); };
  }, [lettersRef, rootRef]);
  return { pointer, rects };
}
