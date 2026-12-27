import React from 'react';
import { Link } from 'react-router-dom';
import { MetalSurface } from './MetalSurface';
import styles from './MetalButton.module.css';

interface BaseProps {
  children: React.ReactNode;
  intent?: 'primary' | 'secondary';
  trailing?: 'dot' | 'arrow' | 'none';
  neighborRefs?: Array<React.RefObject<HTMLElement | null>>;
  className?: string;
  ariaLabel?: string;
  /** Skip the optional WebGL wrapper for controls that must render immediately. */
  disableFx?: boolean;
}

type ButtonVariant = BaseProps & {
  to?: undefined;
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

type RouterLinkVariant = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type ExternalLinkVariant = BaseProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
};

export type MetalButtonProps = ButtonVariant | RouterLinkVariant | ExternalLinkVariant;

export const MetalButton: React.FC<MetalButtonProps> = (props) => {
  const {
    children,
    intent = 'primary',
    trailing = 'dot',
    neighborRefs,
    className = '',
    ariaLabel,
    disableFx = false,
  } = props;

  const classes = [styles.btn, intent === 'primary' ? styles.primary : styles.secondary, className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {trailing === 'dot' && <span className={styles.dot} aria-hidden="true" />}
      {trailing === 'arrow' && (
        <span className={styles.arrow} aria-hidden="true">
          &rarr;
        </span>
      )}
    </>
  );

  let host: React.ReactElement;
  if ('to' in props && typeof props.to === 'string') {
    host = (
      <Link to={props.to} className={classes} aria-label={ariaLabel} onClick={props.onClick}>
        {content}
      </Link>
    );
  } else if ('href' in props && typeof props.href === 'string') {
    host = (
      <a
        href={props.href}
        className={classes}
        aria-label={ariaLabel}
        target={props.target ?? '_blank'}
        rel={props.rel ?? 'noreferrer noopener'}
      >
        {content}
      </a>
    );
  } else {
    const buttonProps = props as ButtonVariant;
    host = (
      <button
        type={buttonProps.type ?? 'button'}
        className={classes}
        aria-label={ariaLabel}
        onClick={buttonProps.onClick}
      >
        {content}
      </button>
    );
  }

  if (disableFx) return host;

  return (
    <MetalSurface
      variant="button"
      strength={intent === 'primary' ? 1.05 : 0.8}
      neighborRefs={neighborRefs}
    >
      {host}
    </MetalSurface>
  );
};
