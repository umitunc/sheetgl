import { describe, it, expect } from 'vitest';
import { createInitialGridState, gridReducer } from '../../src/datagrid/state/gridReducer';
import { trTR } from '../../src/datagrid/i18n/locales/trTR';

describe('gridReducer & createInitialGridState', () => {
  it('creates clean initial state with defaults', () => {
    const state = createInitialGridState();
    expect(state.sortRules).toEqual([]);
    expect(state.groups).toEqual([]);
    expect(state.columnFilters).toEqual({});
    expect(state.searchKeyword).toBe('');
    expect(state.activeOverlay).toBeNull();
    expect(state.rowSelectionMode).toBe('none');
    expect(state.selectedRowKeys.size).toBe(0);
    expect(state.permissions.mode).toBe('write');
  });

  it('handles sorting, grouping toggle, column filters, and clear all filters', () => {
    let state = createInitialGridState();

    state = gridReducer(state, {
      type: 'SET_SORT_RULES',
      payload: [{ selector: 'price', desc: true }],
    });
    expect(state.sortRules).toEqual([{ selector: 'price', desc: true }]);

    state = gridReducer(state, { type: 'TOGGLE_GROUP', payload: 'department' });
    expect(state.groups).toEqual([{ selector: 'department', isExpanded: true }]);

    state = gridReducer(state, { type: 'TOGGLE_GROUP', payload: 'department' });
    expect(state.groups).toEqual([]);

    state = gridReducer(state, {
      type: 'SET_COLUMN_FILTER',
      payload: {
        columnId: 'name',
        filter: { columnId: 'name', mode: 'values', selectedValues: ['Alice'] },
      },
    });
    expect(state.columnFilters.name).toEqual({
      columnId: 'name',
      mode: 'values',
      selectedValues: ['Alice'],
    });

    state = gridReducer(state, { type: 'SET_SEARCH_KEYWORD', payload: 'ali' });
    expect(state.searchKeyword).toBe('ali');

    state = gridReducer(state, { type: 'CLEAR_ALL_FILTERS' });
    expect(state.columnFilters).toEqual({});
    expect(state.searchKeyword).toBe('');
  });

  it('closes conflicting overlays when opening cell editor or header filter', () => {
    let state = createInitialGridState();
    const col = { id: 'a', title: 'A', type: 'text' as const, width: 100 };
    state = gridReducer(state, {
      type: 'OPEN_CONTEXT_MENU',
      payload: { targetType: 'cell', x: 10, y: 10, row: 0, col: 0, column: col },
    });
    expect(state.contextMenu).not.toBeNull();

    state = gridReducer(state, {
      type: 'OPEN_CELL_EDITOR',
      payload: {
        row: 0,
        col: 0,
        x: 0,
        y: 0,
        width: 100,
        height: 32,
        column: col,
        initialValue: 'test',
      },
    });
    expect(state.activeOverlay).not.toBeNull();
    expect(state.contextMenu).toBeNull();
    expect(state.headerFilterState).toBeNull();

    state = gridReducer(state, {
      type: 'SET_EDITOR_VALIDATING',
      payload: { isValidating: true, error: 'Invalid' },
    });
    expect(state.isEditorValidating).toBe(true);
    expect(state.editorValidationError).toBe('Invalid');

    state = gridReducer(state, { type: 'CLOSE_CELL_EDITOR' });
    expect(state.activeOverlay).toBeNull();
    expect(state.editorValidationError).toBeNull();
  });

  it('handles row selection modes (single, multiple, none) and idempotency', () => {
    let state = createInitialGridState({ rowSelectionMode: 'single' });

    state = gridReducer(state, { type: 'TOGGLE_ROW_KEY', payload: 1 });
    expect(Array.from(state.selectedRowKeys)).toEqual([1]);

    state = gridReducer(state, { type: 'TOGGLE_ROW_KEY', payload: 2 });
    expect(Array.from(state.selectedRowKeys)).toEqual([2]);

    state = gridReducer(state, { type: 'SET_ROW_SELECTION_MODE', payload: 'multiple' });
    state = gridReducer(state, { type: 'TOGGLE_ROW_KEY', payload: 3 });
    expect(Array.from(state.selectedRowKeys)).toEqual([2, 3]);

    // Idempotent SET_SELECTED_ROW_KEYS returns same reference
    const same = gridReducer(state, { type: 'SET_SELECTED_ROW_KEYS', payload: [2, 3] });
    expect(same).toBe(state);

    state = gridReducer(state, { type: 'SET_ROW_SELECTION_MODE', payload: 'none' });
    expect(state.selectedRowKeys.size).toBe(0);
  });

  it('handles theme, locale, modals, toast, and config updates', () => {
    let state = createInitialGridState();

    state = gridReducer(state, { type: 'SET_THEME_NAME', payload: 'google-light' });
    expect(state.currentThemeName).toBe('google-light');
    expect(state.resolvedTheme.isDark).toBe(false);

    state = gridReducer(state, { type: 'SET_LOCALE', payload: trTR });
    expect(state.currentLocale.code).toBe(trTR.code);

    state = gridReducer(state, { type: 'SHOW_TOAST', payload: { text: 'Saved', type: 'success' } });
    expect(state.toastMessage?.text).toBe('Saved');

    state = gridReducer(state, { type: 'HIDE_TOAST' });
    expect(state.toastMessage).toBeNull();

    state = gridReducer(state, { type: 'SET_SHOW_BATCH_MODAL', payload: true });
    expect(state.showBatchModal).toBe(true);
  });
});
