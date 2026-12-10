// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, fireEvent, screen, act } from '@testing-library/react';
import { SheetGL } from '../../src/datagrid/ui/SheetGL';
import { ColumnDef } from '../../src/datagrid/types/grid';

describe('SheetGL Infinite Scroll', () => {
  const columns: ColumnDef[] = [
    { id: 'id', title: 'ID', type: 'number', width: 80 },
    { id: 'name', title: 'Name', type: 'text', width: 200 },
  ];

  const makeRows = (count: number) =>
    Array.from({ length: count }, (_, i) => ({ id: i + 1, name: `Row ${i + 1}` }));

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  function findScrollContainer(container: HTMLElement): HTMLDivElement {
    const divs = Array.from(container.querySelectorAll('div'));
    const sc = divs.find((d) => d.style.overflow === 'auto' && d.style.zIndex === '20');
    if (!sc) throw new Error('Scroll container not found');
    return sc;
  }

  it('triggers onLoadMore when scrolled near bottom', () => {
    const onLoadMore = vi.fn();
    const { container } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(20)}
        infiniteScroll={{ hasMore: true, threshold: 100, onLoadMore }}
      />
    );

    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 1000, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 400, configurable: true });
    Object.defineProperty(sc, 'scrollTop', { value: 520, writable: true, configurable: true });

    fireEvent.scroll(sc);
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('triggers onEndReached on downward wheel when all rows fit in viewport', () => {
    const onEndReached = vi.fn();
    const { container } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(10)}
        hasMore={true}
        onEndReached={onEndReached}
      />
    );

    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 380, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 500, configurable: true });
    Object.defineProperty(sc, 'scrollTop', { value: 0, writable: true, configurable: true });

    fireEvent.wheel(sc, { deltaY: 120 });
    expect(onEndReached).toHaveBeenCalledTimes(1);
  });

  it('does not trigger when hasMore is false or loadingMore is true', () => {
    const onLoadMore = vi.fn();
    const { container, rerender } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(10)}
        infiniteScroll={{ hasMore: false, onLoadMore }}
      />
    );

    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 380, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 500, configurable: true });
    fireEvent.wheel(sc, { deltaY: 120 });
    expect(onLoadMore).not.toHaveBeenCalled();

    rerender(
      <SheetGL
        columns={columns}
        dataSource={makeRows(10)}
        infiniteScroll={{ hasMore: true, loading: true, onLoadMore }}
      />
    );
    fireEvent.wheel(sc, { deltaY: 120 });
    expect(onLoadMore).not.toHaveBeenCalled();
    expect(screen.getByTestId('sheetgl-infinite-loading')).toBeDefined();
  });

  it('shows bottom loading pill while async onLoadMore promise is pending', async () => {
    let resolveLoad!: () => void;
    const onLoadMore = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveLoad = resolve;
        })
    );

    const { container } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(10)}
        locale="tr"
        infiniteScroll={{ hasMore: true, onLoadMore }}
      />
    );

    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 380, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 500, configurable: true });

    fireEvent.wheel(sc, { deltaY: 100 });
    expect(onLoadMore).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('sheetgl-infinite-loading').textContent).toContain('Daha fazla satır yükleniyor');

    await act(async () => {
      resolveLoad();
    });
    expect(screen.queryByTestId('sheetgl-infinite-loading')).toBeNull();
  });
});
