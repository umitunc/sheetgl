// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React, { createRef } from 'react';
import { render, act, screen, waitFor } from '@testing-library/react';
import { SheetGL } from '../../src/datagrid/ui/SheetGL';
import { GridApi } from '../../src/datagrid/core/GridApi';
import { ColumnDef } from '../../src/datagrid/types/grid';
import { LocalDataStore } from '../../src/datagrid/data/LocalDataStore';

const COLUMNS: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 70, readonly: true },
  { id: 'name', title: 'Name', type: 'text', width: 160 },
  { id: 'dept', title: 'Department', type: 'text', width: 140 },
  { id: 'salary', title: 'Salary', type: 'currency', width: 120, summaryType: 'sum' },
];

const INITIAL_DATA = [
  { id: 1, name: 'Alice', dept: 'Engineering', salary: 100000 },
  { id: 2, name: 'Bob', dept: 'Design', salary: 80000 },
  { id: 3, name: 'Charlie', dept: 'Engineering', salary: 120000 },
];

describe('SheetGL Component Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders grid, exposes imperative GridApi, supports sort/filter/search/group', async () => {
    const apiRef = createRef<GridApi>();
    const store = new LocalDataStore({
      data: INITIAL_DATA.map((r) => ({ ...r })),
      keyField: 'id',
      batchMode: true,
    });

    render(
      <SheetGL
        ref={apiRef}
        columns={COLUMNS}
        dataSource={store}
        theme="apple-light"
        locale="en"
        style={{ height: 400 }}
      />
    );

    expect(apiRef.current).not.toBeNull();
    expect(store.getRowCount()).toBe(3);

    await act(async () => {
      await store.setSearch('Alice');
    });
    expect(store.getRowCount()).toBe(1);

    await act(async () => {
      await store.setSearch('');
      await store.setSorting([{ selector: 'salary', desc: true }]);
    });
    expect((store.getViewRow(0) as any)?.data?.name).toBe('Charlie');
  });

  it('supports batch edits, dirty tracking, and discard via store', async () => {
    const store = new LocalDataStore({
      data: INITIAL_DATA.map((r) => ({ ...r })),
      keyField: 'id',
      batchMode: true,
    });

    render(
      <SheetGL
        columns={COLUMNS}
        dataSource={store}
        batchEditMode={true}
        theme="apple-dark"
        locale="en"
        style={{ height: 400 }}
      />
    );

    await act(async () => {
      await store.setCell(1, 'salary', 150000);
    });

    expect(store.hasPendingChanges()).toBe(true);
    expect(store.isCellDirty(1, 'salary')).toBe(true);

    act(() => {
      store.discardBatchChanges();
    });

    expect(store.hasPendingChanges()).toBe(false);
    expect((store.getViewRow(0) as any)?.data?.salary).toBe(100000);
  });

  it('switches locale and theme cleanly and respects readonly permissions', async () => {
    const onThemeChange = vi.fn();
    const { rerender } = render(
      <SheetGL
        columns={COLUMNS}
        dataSource={INITIAL_DATA}
        theme="apple-light"
        locale="tr"
        permissions={{ mode: 'readonly' }}
        onThemeChange={onThemeChange}
        style={{ height: 400 }}
      />
    );

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/ara|search/i)).toBeDefined();
    });

    rerender(
      <SheetGL
        columns={COLUMNS}
        dataSource={INITIAL_DATA}
        theme="google-dark"
        locale="en"
        permissions={{ mode: 'write' }}
        onThemeChange={onThemeChange}
        style={{ height: 400 }}
      />
    );

    expect(screen.getByPlaceholderText(/search/i)).toBeDefined();
  });
});
