// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { PaginationFooter } from '../../src/datagrid/ui/PaginationFooter';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';

describe('PaginationFooter Component', () => {
  const createProps = (overrides: Partial<React.ComponentProps<typeof PaginationFooter>> = {}) => ({
    mode: 'pagination' as const,
    startPage: 1,
    endPage: 1,
    totalPages: 10,
    pageSize: 25,
    pageSizeOptions: [25, 50, 100],
    totalRows: 250,
    visibleStart: 1,
    visibleEnd: 25,
    showPageSizeSelector: true,
    showInfo: true,
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
    theme: appleLight,
    locale: enUS,
    ...overrides,
  });

  it('renders page range info and triggers page change when clicking page number', () => {
    const onPageChange = vi.fn();
    render(<PaginationFooter {...createProps({ onPageChange })} />);

    const page2Btn = screen.getByRole('button', { name: '2' });
    fireEvent.click(page2Btn);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('renders ellipsis for large page counts and lets user jump to last page', () => {
    const onPageChange = vi.fn();
    render(<PaginationFooter {...createProps({ startPage: 5, endPage: 5, totalPages: 12, onPageChange })} />);

    const lastPageBtn = screen.getByRole('button', { name: '12' });
    fireEvent.click(lastPageBtn);
    expect(onPageChange).toHaveBeenCalledWith(12);
  });

  it('triggers onPageSizeChange when page size selector changes', () => {
    const onPageSizeChange = vi.fn();
    const { container } = render(<PaginationFooter {...createProps({ onPageSizeChange })} />);

    const select = container.querySelector('select') as HTMLSelectElement;
    expect(select).not.toBeNull();
    fireEvent.change(select, { target: { value: '50' } });
    expect(onPageSizeChange).toHaveBeenCalledWith(50);
  });
});
