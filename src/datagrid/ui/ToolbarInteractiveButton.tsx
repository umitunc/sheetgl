import React, { useState } from 'react';
import type { IGridThemeTokens, ToolbarAppearance } from '../theme/IGridTheme';
import type { ToolbarButtonDisplayMode } from '../types/grid';
import {
  ToolbarButtonTone,
  getToolbarButtonStyle,
} from './toolbarAppearance';

export interface ToolbarInteractiveButtonProps {
  theme: IGridThemeTokens;
  appearance: ToolbarAppearance;
  displayMode: ToolbarButtonDisplayMode;
  tone?: ToolbarButtonTone;
  disabled?: boolean;
  active?: boolean;
  compact?: boolean;
  title?: string;
  ariaLabel?: string;
  onClick?: () => void;
  styleOverride?: React.CSSProperties;
  children: (iconColor?: string) => React.ReactNode;
}

export const ToolbarInteractiveButton: React.FC<ToolbarInteractiveButtonProps> = ({
  theme,
  appearance,
  displayMode,
  tone = 'default',
  disabled = false,
  active,
  compact = false,
  title,
  ariaLabel,
  onClick,
  styleOverride,
  children,
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const resolvedTone: ToolbarButtonTone = active && tone === 'default' ? 'active' : tone;
  const { style, iconColor } = getToolbarButtonStyle({
    theme,
    appearance,
    tone: resolvedTone,
    displayMode,
    disabled,
    hovered,
    pressed,
    compact,
  });

  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      aria-pressed={active !== undefined ? active : undefined}
      data-toolbar-appearance={appearance}
      data-toolbar-tone={resolvedTone}
      data-active={active ? 'true' : undefined}
      onClick={onClick}
      onMouseEnter={() => {
        if (!disabled) setHovered(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => {
        if (!disabled) setPressed(true);
      }}
      onMouseUp={() => setPressed(false)}
      style={styleOverride ? { ...style, ...styleOverride } : style}
    >
      {children(iconColor)}
    </button>
  );
};
