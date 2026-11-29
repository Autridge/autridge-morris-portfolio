import React, { useEffect, useMemo, useState } from 'react';
import {
  MetalFx,
  MetalText as RawMetalText,
  isMetalFxSupported,
} from 'metal-fx';
import { useTheme } from '../context/ThemeContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SITE_CONFIG, type MetalPreset } from '../data/content';

export interface MetalSurfaceProps {
  children: React.ReactElement;
  preset?: MetalPreset;
  variant?: 'button' | 'circle';
  strength?: number;
  shaderScale?: number;
  disableGlow?: boolean;
  /**
   * Optional refs of neighboring elements that should receive proximity reflections
   * in dark mode (via metal-fx) and CSS specular sheen emulation in light mode.
   */
  neighborRefs?: Array<React.RefObject<HTMLElement | null>>;
  /** Light-mode neighbor sheen focal coordinates (CSS percentages) */
  sheenOrigin?: { x: string; y: string };
  /** Force active light-mode neighbor sheen (e.g., in-progress timeline dot) */
  alwaysReflect?: boolean;
  className?: string;
}

function checkWebGLSupport(): boolean {
  try {
    return typeof isMetalFxSupported === 'function' ? isMetalFxSupported() : false;
  } catch {
    return false;
  }
}

/**
 * Unified MetalFX wrapper:
 * - Gates WebGL2 rendering behind isMetalFxSupported()
 * - Binds `theme` to React ThemeContext (dark | light), never just OS preference
 * - Honors prefers-reduced-motion with `paused` + `disableGlow` (static silhouette)
 * - Dark mode: passes neighbor refs for native WebGL proximity reflections
 * - Light mode: adds CSS halo + radial specular sheen on neighboring glass cards
 */
export const MetalSurface: React.FC<MetalSurfaceProps> = ({
  children,
  preset = SITE_CONFIG.metalPreset,
  variant = 'button',
  strength = 1,
  shaderScale = 1,
  disableGlow = false,
  neighborRefs,
  sheenOrigin = { x: '12%', y: '50%' },
  alwaysReflect = false,
  className,
}) => {
  const { theme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [supported, setSupported] = useState<boolean>(false);
  const [isInteracting, setIsInteracting] = useState<boolean>(alwaysReflect);

  useEffect(() => {
    setSupported(checkWebGLSupport());
  }, []);

  // Light-mode CSS specular reflection emulation onto neighboring glass panels
  useEffect(() => {
    if (!neighborRefs || neighborRefs.length === 0) return;
    const active = theme === 'light' && !reducedMotion && (isInteracting || alwaysReflect);

    neighborRefs.forEach((ref) => {
      const el = ref.current;
      if (!el) return;
      el.setAttribute('data-metal-neighbor', 'true');
      el.setAttribute('data-metal-active', active ? 'true' : 'false');
      el.style.setProperty('--sheen-x', sheenOrigin.x);
      el.style.setProperty('--sheen-y', sheenOrigin.y);
    });

    return () => {
      neighborRefs.forEach((ref) => {
        ref.current?.setAttribute('data-metal-active', 'false');
      });
    };
  }, [neighborRefs, theme, reducedMotion, isInteracting, alwaysReflect, sheenOrigin.x, sheenOrigin.y]);

  const enhancedChild = useMemo(() => {
    const existingClass = (children.props as { className?: string }).className ?? '';
    const lightHaloClass = theme === 'light' && !disableGlow ? 'metal-light-halo' : '';
    const mergedClass = [existingClass, lightHaloClass, className].filter(Boolean).join(' ');

    const prevEnter = (children.props as { onMouseEnter?: React.MouseEventHandler }).onMouseEnter;
    const prevLeave = (children.props as { onMouseLeave?: React.MouseEventHandler }).onMouseLeave;
    const prevFocus = (children.props as { onFocus?: React.FocusEventHandler }).onFocus;
    const prevBlur = (children.props as { onBlur?: React.FocusEventHandler }).onBlur;

    return React.cloneElement(children, {
      className: mergedClass,
      onMouseEnter: (e: React.MouseEvent) => {
        setIsInteracting(true);
        prevEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent) => {
        if (!alwaysReflect) setIsInteracting(false);
        prevLeave?.(e);
      },
      onFocus: (e: React.FocusEvent) => {
        setIsInteracting(true);
        prevFocus?.(e);
      },
      onBlur: (e: React.FocusEvent) => {
        if (!alwaysReflect) setIsInteracting(false);
        prevBlur?.(e);
      },
    } as Record<string, unknown>);
  }, [children, theme, disableGlow, className, alwaysReflect]);

  if (!supported) {
    return enhancedChild;
  }

  // Dark-mode proximity reflection props (metal-fx v2 supports reflections in dark mode only).
  // Verify exact prop name in installed node_modules/metal-fx types if upgrading minor versions.
  const darkReflectionProps: Record<string, unknown> =
    theme === 'dark' && !reducedMotion && neighborRefs && neighborRefs.length > 0
      ? { reflectTargets: neighborRefs }
      : {};

  return (
    <MetalFx
      preset={preset}
      variant={variant}
      theme={theme}
      strength={strength}
      shaderScale={shaderScale}
      paused={reducedMotion}
      disableGlow={disableGlow || reducedMotion}
      {...darkReflectionProps}
    >
      {enhancedChild}
    </MetalFx>
  );
};

export interface MetalAccentTextProps {
  children: string;
  preset?: MetalPreset;
  className?: string;
}

/**
 * Waits for web fonts (`document.fonts.ready`) before mounting `MetalText` and
 * neutralizes negative letter-spacing so the WebGL canvas mask eclipses 100% of
 * the glyphs cleanly with zero ghosting or horizontal drift.
 */
export const MetalAccentText: React.FC<MetalAccentTextProps> = ({
  children,
  preset = SITE_CONFIG.metalPreset,
  className = '',
}) => {
  const { theme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [supported, setSupported] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [resizeTick, setResizeTick] = useState(0);

  useEffect(() => {
    setSupported(checkWebGLSupport());
    let active = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }
    return () => {
      active = false;
    };
  }, []);

  // Re-measure cleanly if viewport width changes fluid clamp() typography size
  useEffect(() => {
    if (!supported || !fontsReady) return;
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setResizeTick((t) => t + 1), 180);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [supported, fontsReady]);

  if (!supported || !fontsReady) {
    return <span className={`metal-text-host ${className}`.trim()}>{children}</span>;
  }

  return (
    <RawMetalText
      key={`${theme}-${resizeTick}`}
      preset={preset}
      theme={theme}
      paused={reducedMotion}
      className={`metal-text-host metal-text-host--active ${className}`.trim()}
    >
      {children}
    </RawMetalText>
  );
};

export interface MetalStatusBadgeProps {
  children: React.ReactNode;
  preset?: MetalPreset;
  neighborRefs?: Array<React.RefObject<HTMLElement | null>>;
  className?: string;
}

/**
 * Full-width status pill wrapped in `MetalFx variant="button"` so the liquid-metal
 * ring hugs 100% of the badge text ("Available for work") without clipping or shrinking.
 */
export const MetalStatusBadge: React.FC<MetalStatusBadgeProps> = ({
  children,
  preset = SITE_CONFIG.metalPreset,
  neighborRefs,
  className = '',
}) => {
  return (
    <MetalSurface
      preset={preset}
      variant="button"
      strength={0.85}
      neighborRefs={neighborRefs}
    >
      <span className={`metal-status-pill ${className}`.trim()}>
        <span className="metal-status-pill__dot" aria-hidden="true" />
        <span>{children}</span>
      </span>
    </MetalSurface>
  );
};
