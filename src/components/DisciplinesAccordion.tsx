import React, { useState } from 'react';
import { DISCIPLINES } from '../data/content';
import { MetalSurface } from './MetalSurface';
import styles from './DisciplinesAccordion.module.css';

export const DisciplinesAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string>(DISCIPLINES[0]?.id ?? '');

  return (
    <div className={styles.list}>
      {DISCIPLINES.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `discipline-panel-${item.id}`;
        const btnId = `discipline-btn-${item.id}`;

        return (
          <div key={item.id} className={styles.row}>
            <button
              id={btnId}
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId((curr) => (curr === item.id ? '' : item.id))}
            >
              <span className="index-marker">{item.index}</span>
              <span className={styles.triggerTitle}>{item.title}</span>
              <span className={styles.plusCircle} aria-hidden="true">
                <span className={`${styles.plusIcon} ${isOpen ? styles.plusIconOpen : ''}`}>+</span>
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              className={`${styles.panelShell} ${isOpen ? styles.panelShellOpen : ''}`}
            >
              <div className={styles.panelOverflow}>
                <div className={styles.panel}>
                  <div className={styles.leadBlock}>
                    <div className={styles.thumbStack} aria-hidden="true">
                      <div
                        className={`${styles.thumbCard} ${styles.thumbBack}`}
                        style={{ background: item.accentHue }}
                      />
                      <div
                        className={`${styles.thumbCard} ${styles.thumbFront}`}
                        style={{
                          background: `linear-gradient(135deg, ${item.accentHue}, rgba(14,18,28,0.88))`,
                        }}
                      >
                        {item.track.slice(0, 4).toUpperCase()}
                      </div>
                    </div>
                    <div>
                      <p className={styles.summary}>{item.summary}</p>
                      <p className={styles.example}>Selected work: {item.exampleWork}</p>
                    </div>
                  </div>

                  <div className={styles.catBlock}>
                    <span className={styles.catLabel}>Capabilities</span>
                    <div className={styles.pillWrap}>
                      {item.categories.map((cat, idx) =>
                        idx === 0 && isOpen ? (
                          <MetalSurface key={cat} variant="button" strength={0.65} disableGlow>
                            <span className={styles.pill}>{cat}</span>
                          </MetalSurface>
                        ) : (
                          <span key={cat} className={styles.pill}>
                            {cat}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
