import type React from 'react';
import {
  IGridThemeTokens,
  ToolbarAppearance,
  resolveButtonGlassTokens,
  resolveThemeButtonAppearance,
} from '../theme/IGridTheme';
import type { GridToolbarConfig, ToolbarButtonDisplayMode } from '../types/grid';

export type ToolbarButtonTone = 'default' | 'active' | 'primary' | 'danger' | 'success';

export const GLASS_CONTROL_BACKDROP = 'blur(12px) saturate(165%)';

export const GLASS_SHEEN = {
  light:
    'linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.08) 54%, rgba(255, 255, 255, 0) 100%)',
  dark:
    'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 54%, rgba(255, 255, 255, 0) 100%)',
  accentLight:
    'linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.07) 52%, rgba(0, 0, 0, 0.04) 100%)',
  accentDark:
    'linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.05) 54%, rgba(0, 0, 0, 0.12) 100%)',
} as const;

export function resolveToolbarAppearance(
  theme: IGridThemeTokens,
  toolbarConfig?: GridToolbarConfig
): ToolbarAppearance {
  if (toolbarConfig?.appearance === 'glass' || toolbarConfig?.appearance === 'default') {
    return toolbarConfig.appearance;
  }
  return resolveThemeButtonAppearance(theme);
}

export function getToolbarRootBackdrop(
  theme: IGridThemeTokens,
  appearance: ToolbarAppearance,
  toolbarConfig?: GridToolbarConfig
): string | undefined {
  if (appearance === 'glass') {
    return theme.dom.glassBackdrop && theme.dom.glassBackdrop !== 'none'
      ? theme.dom.glassBackdrop
      : 'blur(16px) saturate(180%)';
  }
  if (toolbarConfig?.appearance === 'default' || theme.dom.glassActive === false) {
    return 'none';
  }
  return theme.dom.glassBackdrop;
}

export function withAlpha(color: string, alpha: number, fallback: string): string {
  const trimmed = color.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(trimmed);
  if (hex) {
    const raw = hex[1];
    const full = raw.length === 3 ? `${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}` : raw;
    return `rgba(${Number.parseInt(full.slice(0, 2), 16)}, ${Number.parseInt(full.slice(2, 4), 16)}, ${Number.parseInt(full.slice(4, 6), 16)}, ${alpha})`;
  }
  const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(trimmed);
  return rgb ? `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${alpha})` : fallback;
}

export function applySurfaceFill(style: React.CSSProperties, fill: string, sheen?: string): void {
  if (fill.includes('gradient(')) {
    style.background = fill;
    return;
  }
  style.backgroundColor = fill;
  if (sheen) style.backgroundImage = sheen;
}

export interface ToolbarButtonStyleOptions {
  theme: IGridThemeTokens;
  appearance: ToolbarAppearance;
  tone?: ToolbarButtonTone;
  displayMode: ToolbarButtonDisplayMode;
  disabled?: boolean;
  hovered?: boolean;
  pressed?: boolean;
  compact?: boolean;
}

export interface ResolvedToolbarButtonStyle {
  style: React.CSSProperties;
  iconColor?: string;
}

export function getToolbarButtonStyle(options: ToolbarButtonStyleOptions): ResolvedToolbarButtonStyle {
  const {
    theme,
    appearance,
    tone = 'default',
    displayMode,
    disabled = false,
    hovered = false,
    pressed = false,
    compact = false,
  } = options;
  const activeHover = hovered && !disabled;
  const activePress = pressed && !disabled;
  const isGlass = appearance === 'glass';

  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: displayMode === 'icon-text' ? (compact ? 4 : 5) : 0,
    padding: compact
      ? displayMode === 'icon' ? '4px 6px' : '3px 8px'
      : displayMode === 'icon' ? '5px 7px' : '4px 9px',
    borderRadius: isGlass ? (compact ? 6 : 8) : compact ? 5 : 6,
    fontSize: compact ? 10.5 : 11,
    fontWeight: tone === 'active' || tone === 'primary' || tone === 'success' ? 650 : 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.42 : 1,
    fontFamily: theme.fontFamily,
    whiteSpace: 'nowrap',
    transition: isGlass
      ? 'background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease, opacity 0.14s ease'
      : 'background-color 0.12s ease, border-color 0.12s ease, opacity 0.12s ease',
    transform: activePress ? 'translateY(0.5px) scale(0.985)' : undefined,
  };

  if (!isGlass) {
    if (tone === 'active' || tone === 'primary') {
      return {
        style: { ...base, border: `1px solid ${theme.dom.accentColor}`, backgroundColor: theme.dom.accentColor, color: '#FFFFFF' },
        iconColor: '#FFFFFF',
      };
    }
    if (tone === 'danger') {
      return {
        style: {
          ...base,
          border: '1px solid rgba(255, 69, 58, 0.35)',
          backgroundColor: activeHover ? theme.dom.buttonHoverBg : theme.dom.inputBg,
          color: '#FF453A',
        },
        iconColor: '#FF453A',
      };
    }
    if (tone === 'success') {
      return {
        style: { ...base, border: '1px solid #30D158', backgroundColor: '#30D158', color: '#FFFFFF' },
        iconColor: '#FFFFFF',
      };
    }
    return {
      style: {
        ...base,
        border: `1px solid ${theme.dom.inputBorder}`,
        backgroundColor: activeHover ? theme.dom.buttonHoverBg : theme.dom.inputBg,
        color: theme.dom.toolbarText,
      },
    };
  }

  const glass = resolveButtonGlassTokens(theme);
  const accent = theme.dom.accentColor;
  const dark = theme.isDark;
  const surfaceSheen = dark ? GLASS_SHEEN.dark : GLASS_SHEEN.light;
  const accentSheen = dark ? GLASS_SHEEN.accentDark : GLASS_SHEEN.accentLight;
  const style: React.CSSProperties = {
    ...base,
    backdropFilter: GLASS_CONTROL_BACKDROP,
    WebkitBackdropFilter: GLASS_CONTROL_BACKDROP,
  };

  if (tone === 'active' || tone === 'primary') {
    const isActive = tone === 'active';
    const alpha = dark
      ? isActive ? (activeHover ? 0.50 : 0.40) : (activeHover ? 0.88 : 0.78)
      : isActive ? (activeHover ? 0.94 : 0.86) : (activeHover ? 0.96 : 0.90);
    const borderAlpha = dark ? (isActive ? 0.78 : 0.92) : (isActive ? 0.96 : 0.98);
    const ring = isActive
      ? `, 0 0 0 1px ${withAlpha(accent, dark ? 0.28 : 0.22, 'rgba(0, 122, 255, 0.24)')}`
      : '';
    applySurfaceFill(style, withAlpha(accent, alpha, `rgba(0, 122, 255, ${alpha})`), accentSheen);
    style.border = `1px solid ${withAlpha(accent, borderAlpha, accent)}`;
    style.color = '#FFFFFF';
    style.boxShadow = `inset 0 1px 0 rgba(255, 255, 255, ${dark ? (isActive ? 0.42 : 0.38) : (isActive ? 0.56 : 0.50)})${ring}, 0 4px 14px ${withAlpha(accent, dark ? 0.35 : 0.30, 'rgba(0, 122, 255, 0.32)')}`;
    return { style, iconColor: '#FFFFFF' };
  }

  if (tone === 'danger' || tone === 'success') {
    const isDanger = tone === 'danger';
    const fill = isDanger
      ? dark
        ? (activeHover ? 'rgba(255, 69, 58, 0.28)' : 'rgba(255, 69, 58, 0.18)')
        : (activeHover ? 'rgba(220, 38, 38, 0.20)' : 'rgba(220, 38, 38, 0.12)')
      : dark
      ? (activeHover ? 'rgba(48, 209, 88, 0.28)' : 'rgba(48, 209, 88, 0.18)')
      : (activeHover ? 'rgba(22, 163, 74, 0.22)' : 'rgba(22, 163, 74, 0.14)');
    const textColor = isDanger ? (dark ? '#FF8078' : '#B91C1C') : (dark ? '#6EE7B7' : '#15803D');
    applySurfaceFill(style, fill, surfaceSheen);
    style.border = isDanger
      ? (dark ? '1px solid rgba(255, 105, 97, 0.44)' : '1px solid rgba(220, 38, 38, 0.36)')
      : (dark ? '1px solid rgba(74, 222, 128, 0.44)' : '1px solid rgba(22, 163, 74, 0.38)');
    style.color = textColor;
    style.boxShadow = dark
      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 4px 12px rgba(0, 0, 0, 0.34)'
      : `inset 0 1px 0 rgba(255, 255, 255, 0.72), 0 2px 8px ${isDanger ? 'rgba(220, 38, 38, 0.12)' : 'rgba(22, 163, 74, 0.12)'}`;
    return { style, iconColor: textColor };
  }

  applySurfaceFill(style, activeHover ? glass.hoverBg : glass.bg, surfaceSheen);
  style.border = `1px solid ${glass.border}`;
  style.color = theme.dom.toolbarText;
  style.boxShadow = `inset 0 1px 0 rgba(255, 255, 255, ${dark ? 0.22 : 0.85}), ${glass.shadow}`;
  return { style };
}
