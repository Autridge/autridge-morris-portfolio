const MOTION_STORAGE_KEY = "abm-motion-preference";

export function motionAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false;
  try {
    const setting = localStorage.getItem(MOTION_STORAGE_KEY);
    if (setting === "on") return true;
    if (setting === "off") return false;
  } catch {
    /* Storage can be unavailable. */
  }
  return true;
}

export function setMotionPreference(enabled: boolean): void {
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    /* optional */
  }
  document.documentElement.dataset.motion = enabled ? "on" : "off";
  window.dispatchEvent(
    new CustomEvent("abm-motion-change", { detail: enabled }),
  );
}
