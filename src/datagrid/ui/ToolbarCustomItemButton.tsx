import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { GridToolbarCustomItem, ToolbarButtonDisplayMode } from '../types/grid';

interface ToolbarCustomItemButtonProps {
  item: GridToolbarCustomItem;
  itemMode: ToolbarButtonDisplayMode;
  isPrimary?: boolean;
  isDanger?: boolean;
  isSuccess?: boolean;
  baseStyle: React.CSSProperties;
  isDark?: boolean;
  renderBtnContent: (
    icon: string,
    label: string,
    mode: ToolbarButtonDisplayMode,
    colorOverride?: string
  ) => React.ReactNode;
}

export const ToolbarCustomItemButton: React.FC<ToolbarCustomItemButtonProps> = ({
  item,
  itemMode,
  isPrimary,
  isDanger,
  isSuccess,
  baseStyle,
  isDark,
  renderBtnContent,
}) => {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; alignRight: boolean } | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const titleText = item.tooltip || item.label;
  const hasDescription = Boolean(item.tooltipDescription);

  const showTooltip = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const el = btnRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const alignRight = rect.left > window.innerWidth - 260;
      setPos({
        top: rect.bottom + 8,
        left: alignRight ? rect.right : rect.left,
        alignRight,
      });
      setOpen(true);
    }, 120);
  };

  const hideTooltip = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpen(false);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const tooltipNode =
    open && pos && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="tooltip"
            style={{
              position: 'fixed',
              top: pos.top,
              left: pos.alignRight ? undefined : pos.left,
              right: pos.alignRight ? window.innerWidth - pos.left : undefined,
              zIndex: 99999,
              maxWidth: 260,
              minWidth: hasDescription ? 190 : undefined,
              padding: hasDescription ? '8px 11px' : '5px 9px',
              borderRadius: 10,
              pointerEvents: 'none',
              backgroundColor: isDark ? 'rgba(28, 32, 40, 0.94)' : 'rgba(255, 255, 255, 0.96)',
              color: isDark ? '#F5F7FA' : '#18181B',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.14)'
                : '1px solid rgba(15, 23, 42, 0.1)',
              boxShadow: isDark
                ? '0 10px 28px rgba(0, 0, 0, 0.48)'
                : '0 10px 28px rgba(15, 23, 42, 0.14)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              fontFamily: 'inherit',
              lineHeight: 1.35,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <span>{titleText}</span>
              {item.tooltipShortcut && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 500,
                    padding: '1px 5px',
                    borderRadius: 4,
                    backgroundColor: isDark
                      ? 'rgba(255, 255, 255, 0.12)'
                      : 'rgba(15, 23, 42, 0.07)',
                    color: isDark ? 'rgba(245, 247, 250, 0.8)' : 'rgba(24, 24, 27, 0.72)',
                  }}
                >
                  {item.tooltipShortcut}
                </span>
              )}
            </div>
            {hasDescription && (
              <div
                style={{
                  marginTop: 3,
                  fontSize: 11,
                  fontWeight: 400,
                  color: isDark ? 'rgba(226, 232, 240, 0.78)' : 'rgba(71, 85, 105, 0.92)',
                }}
              >
                {item.tooltipDescription}
              </div>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        disabled={item.disabled}
        aria-label={titleText}
        onClick={() => {
          hideTooltip();
          item.onClick();
        }}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        style={baseStyle}
      >
        {item.icon
          ? renderBtnContent(
              item.icon,
              item.label,
              itemMode,
              isPrimary || isSuccess ? '#FFFFFF' : isDanger ? '#FF453A' : undefined
            )
          : item.label}
      </button>
      {tooltipNode}
    </>
  );
};
