import React, { useSyncExternalStore } from 'react';
import { TECH_STACK, type StackItem } from '../data/content';
import { GlassPanel } from './GlassPanel';
import { motionAllowed } from './hero/motion.config';
import { Reveal, RevealGroup, RevealItem } from './Reveal';
import { TechLogo } from './TechLogo';
import styles from './StackStrip.module.css';

const MOBILE_QUERY = '(max-width: 640px)';

const MOBILE_GROUPS: {
  label: string;
  categories: readonly StackItem['category'][];
}[] = [
  { label: 'BACKEND & INFRA', categories: ['Backend', 'Infra'] },
  { label: 'LANGUAGES & UI', categories: ['Language', 'Frontend'] },
  { label: 'DESIGN & AI', categories: ['Design', 'AI'] },
];

const subscribeToMobileQuery = (onChange: () => void) => {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

const getMobileSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerSnapshot = () => false;

const subscribeToMotionPreference = (onChange: () => void) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  reducedMotion.addEventListener('change', onChange);
  window.addEventListener('abm-motion-change', onChange);
  return () => {
    reducedMotion.removeEventListener('change', onChange);
    window.removeEventListener('abm-motion-change', onChange);
  };
};

export const StackStrip: React.FC = () => {
  const isMobile = useSyncExternalStore(
    subscribeToMobileQuery,
    getMobileSnapshot,
    getServerSnapshot
  );
  const animateMobileGroups = useSyncExternalStore(
    subscribeToMotionPreference,
    motionAllowed,
    getServerSnapshot
  );

  if (isMobile) {
    return (
      <div className={styles.mobileGroups} role="group" aria-label="Core engineering and design tools">
        {MOBILE_GROUPS.map((group, groupIndex) => {
          const items = TECH_STACK.filter((item) => group.categories.includes(item.category));
          const headingId = `tools-${group.label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`;
          const groupContent = (
            <section className={styles.mobileGroup} key={group.label} aria-labelledby={headingId}>
              <div className={styles.groupHeader}>
                <h3 className={styles.groupLabel} id={headingId}>{group.label}</h3>
                <span className={styles.groupCount}>({items.length})</span>
                <span className={styles.groupRule} aria-hidden="true" />
              </div>
              <ul className={styles.chipList}>
                {items.map((item) => (
                  <li className={styles.chipItem} key={item.id}>
                    <span className={styles.chip} data-proficiency={item.proficiency}>
                      <span className={styles.chipIcon} aria-hidden="true">
                        <TechLogo logoKey={item.logoKey} label={item.name} size={18} />
                      </span>
                      <span>{item.name}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );

          return animateMobileGroups ? (
            <Reveal key={group.label} delayMs={groupIndex * 48} durationMs={320} distance={10}>
              {groupContent}
            </Reveal>
          ) : groupContent;
        })}
      </div>
    );
  }

  return (
    <RevealGroup
      staggerMs={38}
      className={styles.grid}
      role="list"
      ariaLabel="Core engineering and design tools"
    >
      {TECH_STACK.map((item, idx) => (
        <RevealItem
          key={item.id}
          index={idx}
          direction="scale"
          distance={14}
          className={styles.itemWrap}
          role="listitem"
        >
          <GlassPanel as="div" elevation="subtle" className={styles.cell}>
            <span className={styles.iconWrap}>
              <TechLogo logoKey={item.logoKey} label={item.name} size={30} />
            </span>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.badge}>
              {item.category} · {item.proficiency}
            </span>
          </GlassPanel>
        </RevealItem>
      ))}
    </RevealGroup>
  );
};
