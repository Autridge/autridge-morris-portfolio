import React from 'react';
import styles from './BackdropCanvas.module.css';

export interface BackdropCanvasProps {
  /** Optional blurred project artwork crop bleeding through the glass panels */
  artworkUrl?: string;
  /** Optional per-section accent gradient overrides */
  accentColors?: [string, string];
  /** Oversized cropped glyph accents for editorial graphic-design depth */
  glyphs?: [string, string];
}

export const BackdropCanvas: React.FC<BackdropCanvasProps> = ({
  artworkUrl,
  accentColors,
  glyphs = ['&', '01'],
}) => {
  const customStyle = accentColors
    ? ({
        '--backdrop-a': accentColors[0],
        '--backdrop-b': accentColors[1],
      } as React.CSSProperties)
    : undefined;

  return (
    <div className={styles.canvas} style={customStyle} aria-hidden="true">
      <div className={`${styles.meshLayer} css-parallax-slow`} />
      {artworkUrl && (
        <div
          className={`${styles.artworkLayer} css-parallax-reverse`}
          style={{ backgroundImage: `url(${artworkUrl})` }}
        />
      )}
      <div className={styles.motifGrid} />
      <div className={`${styles.glyphLayer} css-parallax-reverse`}>
        <span>{glyphs[0]}</span>
        <span>{glyphs[1]}</span>
      </div>
      <div className={styles.grain} />
    </div>
  );
};
