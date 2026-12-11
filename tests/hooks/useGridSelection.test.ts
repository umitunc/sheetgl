// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGridSelection } from '../../src/datagrid/hooks/useGridSelection';

describe('useGridSelection hook', () => {
  it('selects single cell and notifies callbacks', () => {
    const onRequestRender = vi.fn();
    const onSelectionChanged = vi.fn();
    const { result } = renderHook(() =>
      useGridSelection({ onRequestRender, onSelectionChanged })
    );

    act(() => {
      result.current.selectCell(3, 2);
    });

    expect(result.current.getActiveCell()).toEqual({ row: 3, col: 2 });
    expect(result.current.selectedCellUI).toEqual({ row: 3, col: 2 });
    expect(result.current.getSelectedRange()).toEqual({
      minRow: 3,
      maxRow: 3,
      minCol: 2,
      maxCol: 2,
    });
    expect(onRequestRender).toHaveBeenCalledTimes(1);
    expect(onSelectionChanged).toHaveBeenCalledTimes(1);
  });

  it('selects rectangular range and normalizes inverted coordinates', () => {
    const { result } = renderHook(() => useGridSelection());

    act(() => {
      result.current.selectRange(5, 4, 1, 2);
    });

    expect(result.current.getSelectedRange()).toEqual({
      minRow: 1,
      maxRow: 5,
      minCol: 2,
      maxCol: 4,
    });
  });

  it('selectAll selects full grid and ignores empty bounds', () => {
    const { result } = renderHook(() => useGridSelection());

    act(() => {
      result.current.selectAll(0, 5);
    });
    expect(result.current.selectionVersion).toBe(0);

    act(() => {
      result.current.selectAll(10, 4);
    });
    expect(result.current.getSelectedRange()).toEqual({
      minRow: 0,
      maxRow: 9,
      minCol: 0,
      maxCol: 3,
    });
  });

  it('selectFullRow selects entire row and extends range when isRangeSelect is true', () => {
    const { result } = renderHook(() => useGridSelection());

    act(() => {
      result.current.selectFullRow(2, 5, false);
    });
    expect(result.current.getSelectedRange()).toEqual({
      minRow: 2,
      maxRow: 2,
      minCol: 0,
      maxCol: 4,
    });

    act(() => {
      result.current.selectFullRow(4, 5, true);
    });
    expect(result.current.getSelectedRange()).toEqual({
      minRow: 2,
      maxRow: 4,
      minCol: 0,
      maxCol: 4,
    });
  });

  it('moves selection within bounds and calls onEnsureCellVisible', () => {
    const onEnsureCellVisible = vi.fn();
    const { result } = renderHook(() => useGridSelection({ onEnsureCellVisible }));

    act(() => {
      result.current.selectCell(0, 0);
    });
    act(() => {
      result.current.moveSelection(1, 2, false, 10, 5);
    });

    expect(result.current.getActiveCell()).toEqual({ row: 1, col: 2 });
    expect(onEnsureCellVisible).toHaveBeenCalledWith(1, 2);
  });

  it('clears selection and stops dragging flags', () => {
    const { result } = renderHook(() => useGridSelection());

    act(() => {
      result.current.setIsDraggingSelection(true);
      result.current.setIsDraggingRowNumbers(true);
      result.current.stopDragging();
    });

    expect(result.current.isDraggingSelection).toBe(false);
    expect(result.current.isDraggingRowNumbers).toBe(false);

    act(() => {
      result.current.selectRange(2, 2, 4, 4);
      result.current.clearSelection();
    });
    expect(result.current.getActiveCell()).toEqual({ row: 0, col: 0 });
  });
});
