import React from 'react';
import { DISCIPLINES } from '../data/content';
import styles from './DisciplinesAccordion.module.css';

export const DisciplinesAccordion: React.FC = () => <div className={styles.grid}>
  {DISCIPLINES.map((item, index) => <article key={item.id} className={styles.card} style={{ '--card-index': index } as React.CSSProperties}>
    <div className={styles.meta}><span>{item.index}</span><span className={styles.track}>{item.track.slice(0, 4).toUpperCase()}</span></div>
    <h3>{item.title}</h3>
    <p>{item.summary}</p>
    <div className={styles.example}><span>SELECTED WORK</span><strong>{item.exampleWork}</strong></div>
    <ul>{item.categories.map((category) => <li key={category}>{category}</li>)}</ul>
  </article>)}
</div>;
