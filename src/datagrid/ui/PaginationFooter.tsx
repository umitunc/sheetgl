import React, { useMemo } from 'react';
import { IGridThemeTokens } from '../theme/IGridTheme';
import { IGridLocale } from '../i18n/IGridLocale';
import { GridPaginationMode } from '../types/grid';

export interface PaginationFooterProps {
  mode: GridPaginationMode;
  startPage: number;
  endPage: number;
  totalPages: number;
  pageSize: number;
  pageSizeOptions: number[];
  totalRows: number;
  visibleStart: number;
  visibleEnd: number;
  showPageSizeSelector: boolean;
  showInfo: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  theme: IGridThemeTokens;
  locale: IGridLocale;
}

function buildPageButtons(activePage: number, totalPages: number): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [1];
  const left = Math.max(2, activePage - 1);
  const right = Math.min(totalPages - 1, activePage + 1);

  if (left > 2) pages.push('ellipsis-left');
  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }
  if (right < totalPages - 1) pages.push('ellipsis-right');
  pages.push(totalPages);
  return pages;
}

export const PaginationFooter: React.FC<PaginationFooterProps> = ({
  mode,
  startPage,
  endPage,
  totalPages,
  pageSize,
  pageSizeOptions,
  totalRows,
  visibleStart,
  visibleEnd,
  showPageSizeSelector,
  showInfo,
  onPageChange,
  onPageSizeChange,
  theme,
  locale,
}) => {
  const pageButtons = useMemo(() => buildPageButtons(endPage, totalPages), [endPage, totalPages]);

  const btnBase: React.CSSProperties = {
    minWidth: 28,
    height: 26,
    padding: '0 7px',
    borderRadius: 6,
    border: `1px solid ${theme.dom.inputBorder}`,
    backgroundColor: theme.dom.inputBg,
    color: theme.dom.toolbarText,
    fontSize: 12,
    fontWeight: 600,
    fontFamily: theme.fontFamily,
    fontFeatureSettings: theme.fontFeatureSettings,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'background-color 120ms ease, border-color 120ms ease',
  };

  const rangeText = locale.paginationRange
    ? locale.paginationRange(visibleStart, visibleEnd, totalRows)
    : `${visibleStart}–${visibleEnd} / ${totalRows}`;

  const pageLabel = locale.paginationPage || 'Sayfa';
  const perPageLabel = locale.paginationPerPage || '/ Sayfa';
  const allLabel = locale.paginationAll || 'Tümü';

  const normalizedOptions = useMemo(() => {
    const base = pageSizeOptions.filter((n) => n > 0);
    if (pageSize > 0 && !base.includes(pageSize)) {
      base.push(pageSize);
      base.sort((a, b) => a - b);
    }
    return base;
  }, [pageSizeOptions, pageSize]);

  return (
    <div
      data-testid="sheetgl-pagination-footer"
      data-pagination-mode={mode}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 10,
        padding: '6px 12px',
        minHeight: 38,
        borderTop: `1px solid ${theme.dom.toolbarBorder}`,
        backgroundColor: theme.dom.toolbarBg,
        color: theme.dom.toolbarText,
        fontFamily: theme.fontFamily,
        fontSize: 12,
        flexShrink: 0,
      }}
    >
      {/* Left: Page Navigation Buttons (shown in pagination & hybrid modes) */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
        {mode !== 'infinite' && (
          <>
            <button
              type="button"
              data-testid="sheetgl-page-first"
              disabled={startPage <= 1}
              onClick={() => onPageChange(1)}
              title={locale.paginationFirstPage || 'İlk Sayfa'}
              aria-label={locale.paginationFirstPage || 'İlk Sayfa'}
              style={{
                ...btnBase,
                opacity: startPage <= 1 ? 0.42 : 1,
                cursor: startPage <= 1 ? 'not-allowed' : 'pointer',
              }}
            >
              «
            </button>
            <button
              type="button"
              data-testid="sheetgl-page-prev"
              disabled={startPage <= 1}
              onClick={() => onPageChange(Math.max(1, startPage - 1))}
              title={locale.paginationPrevPage || 'Önceki Sayfa'}
              aria-label={locale.paginationPrevPage || 'Önceki Sayfa'}
              style={{
                ...btnBase,
                opacity: startPage <= 1 ? 0.42 : 1,
                cursor: startPage <= 1 ? 'not-allowed' : 'pointer',
              }}
            >
              ‹
            </button>

            {pageButtons.map((item) => {
              if (typeof item !== 'number') {
                return (
                  <span
                    key={item}
                    style={{
                      padding: '0 4px',
                      opacity: 0.6,
                      fontSize: 12,
                      userSelect: 'none',
                    }}
                  >
                    …
                  </span>
                );
              }
              const isLoadedInWindow = item >= startPage && item <= endPage;
              const isFrontier = item === endPage;
              return (
                <button
                  key={item}
                  type="button"
                  data-testid={`sheetgl-page-${item}`}
                  aria-current={isFrontier ? 'page' : undefined}
                  onClick={() => onPageChange(item)}
                  style={{
                    ...btnBase,
                    borderColor: isFrontier
                      ? theme.dom.accentColor
                      : isLoadedInWindow
                        ? theme.dom.accentColor
                        : theme.dom.inputBorder,
                    backgroundColor: isFrontier
                      ? theme.dom.accentColor
                      : isLoadedInWindow
                        ? theme.dom.badgeBg
                        : theme.dom.inputBg,
                    color: isFrontier
                      ? '#ffffff'
                      : isLoadedInWindow
                        ? theme.dom.badgeText
                        : theme.dom.toolbarText,
                    fontWeight: isLoadedInWindow ? 700 : 600,
                  }}
                >
                  {item}
                </button>
              );
            })}

            <button
              type="button"
              data-testid="sheetgl-page-next"
              disabled={endPage >= totalPages}
              onClick={() => onPageChange(Math.min(totalPages, endPage + 1))}
              title={locale.paginationNextPage || 'Sonraki Sayfa'}
              aria-label={locale.paginationNextPage || 'Sonraki Sayfa'}
              style={{
                ...btnBase,
                opacity: endPage >= totalPages ? 0.42 : 1,
                cursor: endPage >= totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              ›
            </button>
            <button
              type="button"
              data-testid="sheetgl-page-last"
              disabled={endPage >= totalPages}
              onClick={() => onPageChange(totalPages)}
              title={locale.paginationLastPage || 'Son Sayfa'}
              aria-label={locale.paginationLastPage || 'Son Sayfa'}
              style={{
                ...btnBase,
                opacity: endPage >= totalPages ? 0.42 : 1,
                cursor: endPage >= totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              »
            </button>
          </>
        )}

        {showPageSizeSelector && (
          <select
            data-testid="sheetgl-page-size-select"
            aria-label={perPageLabel}
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            style={{
              height: 26,
              padding: '0 8px',
              marginLeft: mode !== 'infinite' ? 6 : 0,
              borderRadius: 6,
              border: `1px solid ${theme.dom.inputBorder}`,
              backgroundColor: theme.dom.inputBg,
              color: theme.dom.inputText,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: theme.fontFamily,
              fontFeatureSettings: theme.fontFeatureSettings,
              cursor: 'pointer',
            }}
          >
            {normalizedOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt} {perPageLabel}
              </option>
            ))}
            <option value={0}>
              {allLabel} ({totalRows})
            </option>
          </select>
        )}
      </div>

      {/* Right: Range & Loaded Page Info */}
      {showInfo && (
        <div
          data-testid="sheetgl-pagination-info"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            fontFeatureSettings: theme.fontFeatureSettings,
            opacity: 0.85,
          }}
        >
          <span>{rangeText}</span>
          {totalPages > 1 && pageSize > 0 && (
            <span
              style={{
                padding: '2px 7px',
                borderRadius: 999,
                backgroundColor: theme.dom.badgeBg,
                color: theme.dom.badgeText,
                fontWeight: 700,
                fontSize: 11,
              }}
            >
              {pageLabel} {startPage === endPage ? endPage : `${startPage}–${endPage}`} / {totalPages}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
