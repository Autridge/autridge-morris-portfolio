import React from 'react';
import { TECH_STACK } from '../data/content';
import styles from './StackStrip.module.css';

export const StackStrip: React.FC = () => <div className={styles.grid} role="list" aria-label="Core tools and technologies">
  {TECH_STACK.map((item) => <div key={item.id} className={styles.tile} role="listitem">
    {(item.proficiency === 'Specialty' || item.proficiency === 'Fluent') && <span className={styles.dot} aria-hidden="true" />}
    <span className={styles.name}>{item.name}</span>
    <span className={styles.meta}>{item.category} · {item.proficiency}</span>
  </div>)}
</div>;
