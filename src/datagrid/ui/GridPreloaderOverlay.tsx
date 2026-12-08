import React from 'react';
import { IGridThemeTokens } from '../theme/IGridTheme';
import { IGridLocale } from '../i18n/IGridLocale';

export interface GridPreloaderOverlayProps {
  visible: boolean;
  theme: IGridThemeTokens;
  locale: IGridLocale;
  loadingText?: string;
  topOffset?: number;
}

/**
 * Built-in, theme-aware preloader overlay for SheetGL.
 * Rendered over the grid body whenever `loading` is true or an async store
 * is fetching initial/empty data, preventing the "No Records to Display" flash.
 */
export const GridPreloaderOverlay: React.FC<GridPreloaderOverlayProps> = ({
  visible,
  theme,
  locale,
  loadingText,
  topOffset = 0,
}) => {
  if (!visible) return null;

  const isTR = locale.code.startsWith('tr');
  const accent = theme.dom.accentColor || '#3b82f6';
  const label = loadingText || locale.loading || (isTR ? 'Veriler yükleniyor...' : 'Loading data...');

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      style={{
        position: 'absolute',
        top: topOffset,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 35,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: theme.isDark
          ? 'rgba(15, 23, 42, 0.72)'
          : 'rgba(248, 250, 252, 0.78)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        pointerEvents: 'auto',
      }}
    >
      <style>{`
        @keyframes sheetgl-preloader-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes sheetgl-preloader-indeterminate {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(60%); }
          100% { transform: translateX(220%); }
        }
      `}</style>
      <div
        style={{
          minWidth: 220,
          maxWidth: 340,
          padding: '18px 24px',
          borderRadius: 14,
          background: theme.isDark
            ? 'rgba(17, 24, 39, 0.94)'
            : 'rgba(255, 255, 255, 0.96)',
          border: `1px solid ${theme.canvas.headerBorder}`,
          boxShadow: theme.isDark
            ? '0 18px 40px -12px rgba(0, 0, 0, 0.65)'
            : '0 18px 40px -12px rgba(15, 23, 42, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          fontFamily: theme.fontFamily,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: `3px solid ${theme.isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(148, 163, 184, 0.28)'}`,
            borderTopColor: accent,
            animation: 'sheetgl-preloader-spin 0.75s linear infinite',
          }}
        />
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.dom.popoverText || (theme.isDark ? '#f1f5f9' : '#0f172a'),
            letterSpacing: '-0.01em',
            textAlign: 'center',
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: '100%',
            height: 4,
            borderRadius: 999,
            overflow: 'hidden',
            background: theme.isDark ? 'rgba(51, 65, 85, 0.55)' : 'rgba(226, 232, 240, 0.9)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: '45%',
              borderRadius: 999,
              background: accent,
              animation: 'sheetgl-preloader-indeterminate 1.25s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </div>
  );
};
