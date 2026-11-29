import React from 'react';

export interface RegistrationMarksProps {
  count?: number;
  className?: string;
}

/**
 * Editorial graphic-design "+" crosshair registration marks aligned to the grid axis.
 */
export const RegistrationMarks: React.FC<RegistrationMarksProps> = ({ count = 4, className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${count}, 1fr)`,
        alignItems: 'center',
        width: '100%',
        pointerEvents: 'none',
        userSelect: 'none',
        paddingBlock: '0.5rem',
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            lineHeight: 1,
            color: 'var(--crosshair)',
            justifySelf: i === 0 ? 'start' : i === count - 1 ? 'end' : 'center',
          }}
        >
          +
        </span>
      ))}
    </div>
  );
};
