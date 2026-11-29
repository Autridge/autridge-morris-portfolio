import React from 'react';
import { TECH_STACK } from '../data/content';
import { GlassPanel } from './GlassPanel';
import { RevealGroup, RevealItem } from './Reveal';
import { TechLogo } from './TechLogo';
import styles from './StackStrip.module.css';

export const StackStrip: React.FC = () => {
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
