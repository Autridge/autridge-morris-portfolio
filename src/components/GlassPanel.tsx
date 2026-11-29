import React from 'react';

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer';
  elevation?: 'base' | 'elevated' | 'subtle' | 'opaque-stack';
  scrim?: boolean;
  innerRef?: React.Ref<HTMLDivElement>;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  as: Tag = 'div',
  elevation = 'base',
  scrim = false,
  className = '',
  innerRef,
  children,
  ...rest
}) => {
  const variantClass =
    elevation === 'elevated'
      ? 'glass-panel glass-panel--elevated'
      : elevation === 'subtle'
      ? 'glass-panel glass-panel--subtle'
      : elevation === 'opaque-stack'
      ? 'glass-panel glass-panel--opaque-stack'
      : 'glass-panel';

  const classes = [variantClass, scrim ? 'glass-panel--scrim' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={innerRef as React.Ref<never>} className={classes} {...rest}>
      {children}
    </Tag>
  );
};
