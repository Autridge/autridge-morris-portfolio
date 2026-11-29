import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { MetalSurface } from './MetalSurface';

export interface ThemeToggleProps {
  neighborRefs?: Array<React.RefObject<HTMLElement | null>>;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ neighborRefs }) => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <MetalSurface variant="circle" strength={0.95} neighborRefs={neighborRefs}>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
        aria-pressed={isLight}
        title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          display: 'inline-grid',
          placeItems: 'center',
          background: 'var(--glass-bg-elevated)',
          border: '1px solid var(--glass-border-strong)',
          color: 'var(--ink-primary)',
          cursor: 'pointer',
          padding: 0,
          flexShrink: 0,
        }}
      >
        {isLight ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )}
      </button>
    </MetalSurface>
  );
};
