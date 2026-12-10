// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { SheetGL } from '../../src/datagrid/ui/SheetGL';
import { ColumnDef } from '../../src/datagrid/types/grid';

describe('SheetGL Built-in Hybrid Pagination & Infinite Scroll', () => {
  const columns: ColumnDef[] = [
    { id: 'id', title: 'ID', type: 'number', width: 80 },
    { id: 'title', title: 'Başlık', type: 'text', width: 220 },
  ];

  const makeRows = (count: number) =>
    Array.from({ length: count }, (_, i) => ({ id: i + 1, title: `Sınav ${i + 1}` }));

  function findScrollContainer(container: HTMLElement): HTMLDivElement {
    const divs = Array.from(container.querySelectorAll('div'));
    const sc = divs.find((d) => d.style.overflow === 'auto' && d.style.zIndex === '20');
    if (!sc) throw new Error('Scroll container not found');
    return sc;
  }

  it('supports both pagination clicks and infinite scroll expansion in hybrid mode', () => {
    const { container } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(52)}
        locale="tr"
        pagination={{ mode: 'hybrid', pageSize: 10, pageSizeOptions: [10, 25, 50] }}
      />
    );

    const footer = screen.getByTestId('sheetgl-pagination-footer');
    expect(footer.getAttribute('data-pagination-mode')).toBe('hybrid');
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('1–10');
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('Sayfa 1 / 6');

    // Wheel down at bottom -> hybrid infinite scroll loads page 2 (rows 1–20)
    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 380, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 500, configurable: true });
    Object.defineProperty(sc, 'scrollTop', { value: 0, writable: true, configurable: true });

    fireEvent.wheel(sc, { deltaY: 120 });
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('1–20');
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('Sayfa 1–2 / 6');

    // Click page 3 -> jumps cleanly to single page 3 (rows 21–30)
    fireEvent.click(screen.getByTestId('sheetgl-page-3'));
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('21–30');
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('Sayfa 3 / 6');
  });

  it('allows changing page size including All (0)', () => {
    render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(52)}
        locale="tr"
        pagination={{ mode: 'hybrid', pageSize: 10, pageSizeOptions: [10, 25, 50] }}
      />
    );

    const select = screen.getByTestId('sheetgl-page-size-select') as HTMLSelectElement;
    fireEvent.change(select, { target: { value: '25' } });
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('1–25');
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('Sayfa 1 / 3');

    fireEvent.change(select, { target: { value: '0' } });
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('1–52');
  });

  it('does not auto-expand on wheel in pure pagination mode', () => {
    const { container } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(30)}
        locale="tr"
        pagination={{ mode: 'pagination', pageSize: 10 }}
      />
    );

    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 380, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 500, configurable: true });
    fireEvent.wheel(sc, { deltaY: 120 });

    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('1–10');
    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('Sayfa 1 / 3');
  });

  it('hides page buttons and auto-expands in infinite mode', () => {
    const { container } = render(
      <SheetGL
        columns={columns}
        dataSource={makeRows(30)}
        locale="tr"
        pagination={{ mode: 'infinite', pageSize: 10 }}
      />
    );

    expect(screen.queryByTestId('sheetgl-page-1')).toBeNull();
    const sc = findScrollContainer(container);
    Object.defineProperty(sc, 'scrollHeight', { value: 380, configurable: true });
    Object.defineProperty(sc, 'clientHeight', { value: 500, configurable: true });
    fireEvent.wheel(sc, { deltaY: 120 });

    expect(screen.getByTestId('sheetgl-pagination-info').textContent).toContain('1–20');
  });
});
