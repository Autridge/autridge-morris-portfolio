import React from 'react';

/**
 * Inline brand and technology SVG marks modeled on thesvg.org vector catalog.
 * Usage note: Each mark belongs to its respective trademark holder (NestJS, OpenJS/Node.js,
 * Oracle/Java, Microsoft/TypeScript, Meta/React, PostgreSQL, Docker, Figma, Adobe).
 * Used strictly in a nominative portfolio skills context; review individual brand guidelines
 * before commercial redistribution.
 */
export interface TechLogoProps {
  logoKey: string;
  label: string;
  size?: number;
}

const SVG_MARKS: Record<string, React.ReactNode> = {
  nestjs: (
    <path
      fill="currentColor"
      d="M12 2.4c-3.9 0-7.2 2.4-8.6 5.9 1.7-.9 3.9-.6 5.3.9 1.1 1.2 1.4 3 .8 4.6-.5 1.3-1.8 2.1-3.1 2-.9-.1-1.7-.6-2.2-1.4-.1 3.7 2.8 7.2 7.5 7.2 5.4 0 9.6-4.2 9.6-9.5C21.3 6.5 17.2 2.4 12 2.4Zm3.3 12.1c-.9.9-2.2 1.3-3.5 1.1 1.7-.8 2.7-2.6 2.5-4.6-.2-2-1.6-3.7-3.6-4.2 2.7-.6 5.5 1.1 6.1 3.8.3 1.4-.1 2.9-1.5 3.9Z"
    />
  ),
  nodejs: (
    <path
      fill="currentColor"
      d="M12 2 3.2 7.1v9.8L12 22l8.8-5.1V7.1L12 2Zm0 2.3 6.8 3.9v7.6L12 19.7l-6.8-3.9V8.2L12 4.3Zm-.9 4.2v4.9c0 .7-.4 1.1-1.1 1.1-.5 0-.9-.2-1.2-.6l-1.2 1c.6.8 1.5 1.3 2.6 1.3 1.7 0 2.8-1 2.8-2.8V8.5h-1.9Zm4.7-.1c-1.5 0-2.5.8-2.5 2s.8 1.7 2.2 2l.7.2c.6.1.9.3.9.7 0 .5-.4.8-1.1.8-.8 0-1.3-.3-1.7-.8l-1.1 1c.6.9 1.6 1.4 2.8 1.4 1.8 0 2.9-.9 2.9-2.2 0-1.1-.7-1.8-2.2-2.1l-.7-.1c-.6-.1-.9-.3-.9-.7 0-.4.3-.7.9-.7.6 0 1 .2 1.3.7l1.1-.9c-.5-.8-1.4-1.3-2.6-1.3Z"
    />
  ),
  express: (
    <path
      fill="currentColor"
      d="M3.2 16.5V7.5h6.1v1.4H4.9v2.3h4v1.4h-4v2.5h4.6v1.4H3.2Zm8.1 0 3.1-4.6-2.9-4.4h1.9l2 3.2 2-3.2h1.8l-2.9 4.4 3.1 4.6h-1.9l-2.1-3.4-2.1 3.4h-1.9Z"
    />
  ),
  java: (
    <path
      fill="currentColor"
      d="M9.6 17.1s-.9.5.6.7c1.9.2 2.9.2 5-.2 0 0 .6.3 1.3.6-4.7 2-10.7-.1-6.9-1.1Zm-.6-2.4s-1 .7.5.9c2.1.2 3.8.2 6.7-.3 0 0 .4.4 1 .6-5.7 1.7-12 .1-8.2-1.2Zm4.2-4c1.2 1.4-.3 2.6-.3 2.6s3-1.5 1.6-3.5c-1.3-1.8-2.3-2.7 3.1-5.8 0 0-8.4 2.1-4.4 6.7Zm6.3 8.1s.7.6-.8 1c-2.8.9-11.7 1.1-14.2 0-.9-.4.8-.9 1.3-1 .5-.1.9-.1.9-.1-1-.7-6.4 1.4-2.7 2 9.8 1.6 17.8-.7 15.5-1.9ZM10 12.2s-4.2 1-1.5 1.3c1.1.1 3.4.1 5.5-.1 1.7-.1 3.5-.5 3.5-.5s-.6.3-1.1.6c-4.3 1.1-12.6.6-10.2-.5 2-.9 3.8-.8 3.8-.8Zm7.3 3.9c4.4-2.3 2.4-4.5.9-4.2-.3.1-.5.1-.5.1s.1-.2.4-.3c2.8-1 5 2.9-.9 4.5 0 0 .1-.1.1-.1ZM14.6 3s2.4 2.4-2.3 6.2c-3.8 3-.9 4.7 0 6.7-2.2-2-3.8-3.7-2.7-5.3 1.6-2.3 5.9-3.5 5-7.6Z"
    />
  ),
  typescript: (
    <path
      fill="currentColor"
      d="M3 3h18v18H3V3Zm1.8 1.8v14.4h14.4V4.8H4.8Zm3.1 6.7H6.2V9.9h5.6v1.6h-1.8v6H7.9v-6Zm4.9 4.5c.6.4 1.4.7 2.2.7 1.3 0 2.1-.6 2.1-1.5 0-.9-.6-1.3-1.9-1.7-1.6-.5-2.6-1.2-2.6-2.6 0-1.5 1.2-2.5 3.1-2.5.9 0 1.7.2 2.2.5l-.5 1.5c-.4-.2-1-.5-1.7-.5-.9 0-1.4.4-1.4 1 0 .7.6 1 1.9 1.5 1.7.6 2.6 1.3 2.6 2.8 0 1.6-1.2 2.8-3.4 2.8-1.1 0-2.1-.3-2.7-.7l.6-1.5Z"
    />
  ),
  javascript: (
    <path
      fill="currentColor"
      d="M3 3h18v18H3V3Zm1.8 1.8v14.4h14.4V4.8H4.8Zm5.7 5.2h1.9v5.2c0 1.8-.9 2.7-2.6 2.7-.9 0-1.7-.3-2.2-.9l1-1.3c.3.4.7.6 1.1.6.5 0 .8-.3.8-1V10Zm3.2 6.2c.6.4 1.3.7 2.1.7.8 0 1.3-.3 1.3-.9 0-.5-.4-.8-1.4-1.2-1.4-.5-2.3-1.2-2.3-2.4 0-1.4 1.1-2.3 2.8-2.3.9 0 1.6.2 2.1.6l-.6 1.4c-.4-.3-.9-.5-1.5-.5-.7 0-1.1.3-1.1.7 0 .5.4.8 1.5 1.1 1.5.5 2.2 1.2 2.2 2.5 0 1.5-1.1 2.5-3 2.5-1 0-1.9-.3-2.6-.8l.5-1.4Z"
    />
  ),
  react: (
    <g fill="none" stroke="currentColor" strokeWidth="1.45">
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.7" />
      <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" />
    </g>
  ),
  postgresql: (
    <path
      fill="currentColor"
      d="M15.9 4.2c-1.4-.5-2.8-.4-3.9.2-1.1-.6-2.5-.7-3.9-.2-2.6.9-3.9 3.7-3.5 6.8.3 2.4 1.5 4.4 3 5.4.7.4 1.4.4 1.9-.1.4-.4.6-1 .6-1.7v-2.1c.6.2 1.2.3 1.9.3s1.3-.1 1.9-.3v2.5c0 1.8.8 3.2 2.1 4.2.5.4 1.2.3 1.5-.2.3-.5.2-1.2-.3-1.5-.8-.6-1.2-1.4-1.2-2.5v-.5c1.9-1 3.1-3.1 3.4-5.7.4-2.8-.9-4.7-3.5-4.6Zm-6 5.6a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Zm4.2 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z"
    />
  ),
  docker: (
    <path
      fill="currentColor"
      d="M10.5 6.2h2.2v2.1h-2.2V6.2Zm-2.7 2.6H10v2.1H7.8V8.8Zm2.7 0h2.2v2.1h-2.2V8.8Zm2.7 0h2.2v2.1h-2.2V8.8Zm-8.1 2.6h2.2v2.1H5.1v-2.1Zm2.7 0H10v2.1H7.8v-2.1Zm2.7 0h2.2v2.1h-2.2v-2.1Zm2.7 0h2.2v2.1h-2.2v-2.1Zm6.4-.5c-.6-.4-1.5-.5-2.3-.3-.1-.9-.7-1.6-1.4-2.1l-.3-.2-.2.3c-.4.6-.5 1.5-.4 2.2.1.5.3 1 .6 1.3-.4.2-1 .3-1.5.3H3.1l-.1.4c-.1 1.5.2 3 1 4.1 1 1.3 2.5 2 4.6 2 4.4 0 7.7-2 9.2-5.7.6 0 1.9 0 2.6-1.3l.1-.2-.9-.8Z"
    />
  ),
  figma: (
    <path
      fill="currentColor"
      d="M9.5 3A2.5 2.5 0 0 0 7 5.5 2.5 2.5 0 0 0 9.5 8H12V3H9.5Zm0 6A2.5 2.5 0 0 0 7 11.5 2.5 2.5 0 0 0 9.5 14H12V9H9.5Zm0 6A2.5 2.5 0 0 0 7 17.5 2.5 2.5 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V15H9.5ZM13 3v5h2a2.5 2.5 0 0 0 0-5h-2Zm2 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
    />
  ),
  illustrator: (
    <path
      fill="currentColor"
      d="M3.5 3.5h17v17h-17v-17Zm1.6 1.6v13.8h13.8V5.1H5.1Zm4.7 3.1h1.9l2.7 7.6h-1.8l-.5-1.7H9.3l-.6 1.7H7l2.8-7.6Zm1 2-.9 2.6h1.7l-.8-2.6Zm4.7.2h1.6v5.4h-1.6v-5.4Zm.8-2.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
    />
  ),
  photoshop: (
    <path
      fill="currentColor"
      d="M3.5 3.5h17v17h-17v-17Zm1.6 1.6v13.8h13.8V5.1H5.1Zm2.3 3.2h2.7c1.6 0 2.7.9 2.7 2.4 0 1.6-1.1 2.5-2.8 2.5H9v2.6H7.4V8.3Zm1.6 1.4v2.1h1c.8 0 1.2-.4 1.2-1.1 0-.7-.4-1-1.2-1H9Zm4.4 4.6c.5.3 1.1.5 1.7.5.6 0 .9-.2.9-.6s-.3-.5-1.1-.8c-1.1-.4-1.7-.9-1.7-1.9 0-1.1.9-1.9 2.2-1.9.7 0 1.3.2 1.7.4l-.4 1.2c-.3-.2-.8-.4-1.2-.4-.5 0-.8.2-.8.5 0 .4.3.5 1.1.8 1.1.4 1.7.9 1.7 1.9 0 1.2-.9 2-2.4 2-.8 0-1.5-.2-2-.6l.3-1.1Z"
    />
  ),
};

export const TechLogo: React.FC<TechLogoProps> = ({ logoKey, label, size = 28 }) => {
  const key = logoKey.toLowerCase();
  const mark = SVG_MARKS[key];

  if (!mark) {
    // Neutral accessible text fallback if an SVG cannot be found
    return (
      <span
        role="img"
        aria-label={label}
        style={{
          display: 'inline-grid',
          placeItems: 'center',
          minWidth: size,
          height: size,
          paddingInline: 6,
          borderRadius: 6,
          border: '1px solid var(--hairline)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          fontWeight: 600,
        }}
      >
        {label.slice(0, 3).toUpperCase()}
      </span>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <title>{label}</title>
      {mark}
    </svg>
  );
};
