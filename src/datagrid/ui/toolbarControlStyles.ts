import type React from 'react';
import {
  IGridThemeTokens,
  ToolbarAppearance,
  resolveButtonGlassTokens,
} from '../theme/IGridTheme';
import {
  GLASS_CONTROL_BACKDROP,
  GLASS_SHEEN,
  applySurfaceFill,
  withAlpha,
} from './toolbarAppearance';

export function getToolbarInputStyle(
  theme: IGridThemeTokens,
  appearance: ToolbarAppearance,
  focused: boolean
): React.CSSProperties {
  const isGlass = appearance === 'glass';
  const base: React.CSSProperties = {
    width: '100%',
    padding: '5px 26px 5px 28px',
    color: theme.dom.inputText,
    borderRadius: isGlass ? 8 : 6,
    outline: 'none',
    fontSize: 12,
    fontFamily: theme.fontFamily,
    boxSizing: 'border-box',
    transition: isGlass
      ? 'background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease'
      : 'border-color 0.12s ease',
  };
  if (!isGlass) {
    return {
      ...base,
      backgroundColor: theme.dom.inputBg,
      border: `1px solid ${focused ? theme.dom.inputFocusBorder : theme.dom.inputBorder}`,
    };
  }
  const glass = resolveButtonGlassTokens(theme);
  const style: React.CSSProperties = {
    ...base,
    border: `1px solid ${focused ? theme.dom.inputFocusBorder : glass.border}`,
    backdropFilter: GLASS_CONTROL_BACKDROP,
    WebkitBackdropFilter: GLASS_CONTROL_BACKDROP,
    boxShadow: focused
      ? `inset 0 1px 0 rgba(255, 255, 255, ${theme.isDark ? 0.22 : 0.85}), 0 0 0 2px ${withAlpha(theme.dom.inputFocusBorder, 0.24, 'rgba(0, 122, 255, 0.24)')}, ${glass.shadow}`
      : `inset 0 1px 0 rgba(255, 255, 255, ${theme.isDark ? 0.20 : 0.82}), ${glass.shadow}`,
  };
  applySurfaceFill(style, focused ? glass.hoverBg : glass.bg, theme.isDark ? GLASS_SHEEN.dark : GLASS_SHEEN.light);
  return style;
}

export function getToolbarSelectStyle(
  theme: IGridThemeTokens,
  appearance: ToolbarAppearance,
  options?: { padding?: string; warning?: boolean; fontWeight?: number }
): React.CSSProperties {
  const isGlass = appearance === 'glass';
  const warning = options?.warning ?? false;
  const base: React.CSSProperties = {
    padding: options?.padding ?? '4px 8px',
    borderRadius: isGlass ? 8 : 6,
    outline: 'none',
    fontSize: 11,
    fontWeight: options?.fontWeight ?? 600,
    cursor: 'pointer',
    fontFamily: theme.fontFamily,
    transition: isGlass
      ? 'background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease'
      : 'border-color 0.12s ease',
  };
  if (!isGlass) {
    return {
      ...base,
      backgroundColor: warning ? 'rgba(255, 159, 10, 0.16)' : theme.dom.inputBg,
      color: warning ? '#FF9F0A' : theme.dom.inputText,
      border: `1px solid ${warning ? 'rgba(255, 159, 10, 0.4)' : theme.dom.inputBorder}`,
    };
  }
  const glass = resolveButtonGlassTokens(theme);
  const style: React.CSSProperties = {
    ...base,
    color: warning ? (theme.isDark ? '#FFB340' : '#B45309') : theme.dom.inputText,
    border: `1px solid ${
      warning
        ? theme.isDark
          ? 'rgba(255, 159, 10, 0.48)'
          : 'rgba(217, 119, 6, 0.42)'
        : glass.border
    }`,
    backdropFilter: GLASS_CONTROL_BACKDROP,
    WebkitBackdropFilter: GLASS_CONTROL_BACKDROP,
    boxShadow: `inset 0 1px 0 rgba(255, 255, 255, ${theme.isDark ? 0.20 : 0.85}), ${glass.shadow}`,
  };
  applySurfaceFill(
    style,
    warning ? (theme.isDark ? 'rgba(255, 159, 10, 0.20)' : 'rgba(251, 191, 36, 0.18)') : glass.bg,
    theme.isDark ? GLASS_SHEEN.dark : GLASS_SHEEN.light
  );
  return style;
}

export function getToolbarSegmentedContainerStyle(
  theme: IGridThemeTokens,
  appearance: ToolbarAppearance
): React.CSSProperties {
  if (appearance === 'default') {
    return {
      display: 'inline-flex',
      alignItems: 'center',
      backgroundColor: theme.dom.inputBg,
      border: `1px solid ${theme.dom.inputBorder}`,
      borderRadius: 6,
      padding: 1,
      gap: 1,
    };
  }
  const glass = resolveButtonGlassTokens(theme);
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    border: `1px solid ${glass.border}`,
    borderRadius: 8,
    padding: 2,
    gap: 2,
    backdropFilter: GLASS_CONTROL_BACKDROP,
    WebkitBackdropFilter: GLASS_CONTROL_BACKDROP,
    boxShadow: `inset 0 1px 0 rgba(255, 255, 255, ${theme.isDark ? 0.20 : 0.85}), ${glass.shadow}`,
  };
  applySurfaceFill(style, glass.bg, theme.isDark ? GLASS_SHEEN.dark : GLASS_SHEEN.light);
  return style;
}

export function getToolbarSegmentItemStyle(
  theme: IGridThemeTokens,
  appearance: ToolbarAppearance,
  active: boolean
): React.CSSProperties {
  const isGlass = appearance === 'glass';
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 3,
    padding: '3px 6px',
    borderRadius: isGlass ? 6 : 4,
    border: 'none',
    fontSize: 10,
    fontWeight: active ? 700 : 500,
    cursor: 'pointer',
    fontFamily: theme.fontFamily,
    transition: isGlass ? 'background-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease' : undefined,
  };
  if (!active) {
    return { ...base, backgroundColor: 'transparent', color: theme.dom.toolbarText };
  }
  if (!isGlass) {
    return { ...base, backgroundColor: theme.dom.accentColor, color: '#FFFFFF' };
  }
  const accent = theme.dom.accentColor;
  const style: React.CSSProperties = {
    ...base,
    color: '#FFFFFF',
    boxShadow: `inset 0 1px 0 rgba(255, 255, 255, ${theme.isDark ? 0.42 : 0.56}), 0 2px 8px ${withAlpha(accent, 0.30, 'rgba(0, 122, 255, 0.30)')}`,
  };
  applySurfaceFill(
    style,
    withAlpha(accent, theme.isDark ? 0.46 : 0.88, accent),
    theme.isDark ? GLASS_SHEEN.accentDark : GLASS_SHEEN.accentLight
  );
  return style;
}

export function getToolbarBatchContainerStyle(
  theme: IGridThemeTokens,
  appearance: ToolbarAppearance
): React.CSSProperties {
  const base: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    padding: '2px 6px',
    borderRadius: appearance === 'glass' ? 9 : 7,
    backgroundColor: theme.isDark ? 'rgba(48, 209, 88, 0.14)' : 'rgba(52, 199, 89, 0.12)',
    border: '1px solid rgba(48, 209, 88, 0.4)',
  };
  if (appearance === 'default') return base;
  return {
    ...base,
    backdropFilter: GLASS_CONTROL_BACKDROP,
    WebkitBackdropFilter: GLASS_CONTROL_BACKDROP,
    boxShadow: theme.isDark
      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 4px 12px rgba(0, 0, 0, 0.30)'
      : 'inset 0 1px 0 rgba(255, 255, 255, 0.78), 0 2px 8px rgba(22, 163, 74, 0.12)',
  };
}
