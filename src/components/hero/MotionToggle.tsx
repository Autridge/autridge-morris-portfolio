import React, { useEffect, useState } from "react";
import { motionAllowed, setMotionPreference } from "./motion.config";
import styles from "./MotionToggle.module.css";

export const MotionToggle: React.FC = () => {
  const [enabled, setEnabled] = useState(motionAllowed);
  const [reducedBySystem, setReducedBySystem] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    document.documentElement.dataset.motion = motionAllowed() ? "on" : "off";
    const preferenceChanged = () => setEnabled(motionAllowed());
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const systemPreferenceChanged = () => {
      setReducedBySystem(media.matches);
      setEnabled(motionAllowed());
      document.documentElement.dataset.motion = motionAllowed() ? "on" : "off";
    };
    window.addEventListener("abm-motion-change", preferenceChanged);
    media.addEventListener("change", systemPreferenceChanged);
    return () => {
      window.removeEventListener("abm-motion-change", preferenceChanged);
      media.removeEventListener("change", systemPreferenceChanged);
    };
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    setMotionPreference(next);
  };

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={reducedBySystem ? "Motion disabled by system reduced-motion setting" : enabled ? "Turn motion off" : "Turn motion on"}
      aria-pressed={enabled}
      aria-describedby="motion-toggle-tooltip"
      title={reducedBySystem ? "Motion is off because reduced motion is enabled in your system settings" : enabled ? "Motion on — turn off" : "Motion off — turn on"}
      disabled={reducedBySystem}
      onClick={toggle}
    >
      {enabled ? (
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10" /></svg>
      ) : (
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6V4Z" /></svg>
      )}
      <span id="motion-toggle-tooltip" role="tooltip" className={styles.tooltip}>{reducedBySystem ? "Reduced motion is on in system settings" : enabled ? "Motion on · click to pause" : "Motion off · click to resume"}</span>
    </button>
  );
};
