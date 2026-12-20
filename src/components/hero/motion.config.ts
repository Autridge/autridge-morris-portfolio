import { spring } from "animejs";

export const MOTION = {
  duration: {
    micro: 140,
    feedback: 220,
    radarTrail: 380,
    transition: 320,
    entrance: 340,
    svgDraw: 1000,
    ambient: 11000,
    touchWave: 100,
    ripple: 150,
    ripplePeak: 75,
    rippleSettle: 75,
  },
  ease: { out: "out(4)", linear: "linear" },
  spring: { stiffness: 360, damping: 34, mass: 0.55 },
  weight: { resting: 600, medium: 750, peak: 900 },
  stagger: { entrance: 42, ripple: 27, touchWave: 50 },
  distance: {
    entranceY: 12,
    letterLift: 20,
    letterTilt: 2.8,
    packetInterval: 900,
    packetDelay: 700,
  },
  opacity: { glow: 0.45 },
  threshold: {
    letter: 240,
    radar: 180,
    lock: 26,
    nodeRevealRadiusPx: 160,
    tilt: 6,
    longTaskMs: 50,
  },
  storageKey: "abm-motion-preference",
} as const;

export function createMotionSpring() {
  return spring({ ...MOTION.spring });
}

export function motionAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false;
  try {
    const setting = localStorage.getItem(MOTION.storageKey);
    if (setting === "on") return true;
    if (setting === "off") return false;
  } catch {
    /* Storage can be unavailable. */
  }
  return true;
}

export function setMotionPreference(enabled: boolean): void {
  try {
    localStorage.setItem(MOTION.storageKey, enabled ? "on" : "off");
  } catch {
    /* optional */
  }
  document.documentElement.dataset.motion = enabled ? "on" : "off";
  window.dispatchEvent(
    new CustomEvent("abm-motion-change", { detail: enabled }),
  );
}
