// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGridEditing } from '../../src/datagrid/hooks/useGridEditing';

describe('useGridEditing hook', () => {
  it('starts in non-editing state and enters editing mode on startEditingCell', () => {
    const onRequestRender = vi.fn();
    const { result } = renderHook(() => useGridEditing({ onRequestRender }));

    expect(result.current.isEditing).toBe(false);
    expect(result.current.editingCell).toBeNull();

    act(() => {
      result.current.startEditingCell(2, 5, 'Alice', 'A', { x: 10, y: 20, width: 100, height: 32 });
    });

    expect(result.current.isEditing).toBe(true);
    expect(result.current.editingCell?.col).toBe(2);
    expect(result.current.editingCell?.row).toBe(5);
    expect(result.current.editingCell?.initialValue).toBe('Alice');
    expect(result.current.editingCell?.initialChar).toBe('A');
    expect(onRequestRender).toHaveBeenCalled();
  });

  it('prevents editing when onBeforeStartEditing returns false', () => {
    const onBeforeStartEditing = vi.fn(() => false);
    const { result } = renderHook(() => useGridEditing({ onBeforeStartEditing }));

    act(() => {
      result.current.startEditingCell(0, 0, 'Locked');
    });

    expect(onBeforeStartEditing).toHaveBeenCalledWith(0, 0, 'Locked');
    expect(result.current.isEditing).toBe(false);
    expect(result.current.editingCell).toBeNull();
  });

  it('commits new value with move direction and clears editing state', () => {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useGridEditing({ onCommit }));

    act(() => {
      result.current.startEditingCell(1, 3, 'Old');
    });
    act(() => {
      result.current.commitEditing('New', 'down');
    });

    expect(onCommit).toHaveBeenCalledWith(
      'New',
      3,
      1,
      'down',
      expect.objectContaining({ id: '1', type: 'text' })
    );
    expect(result.current.isEditing).toBe(false);
    expect(result.current.editingCell).toBeNull();
  });

  it('cancels editing without calling onCommit', () => {
    const onCommit = vi.fn();
    const onCancel = vi.fn();
    const { result } = renderHook(() => useGridEditing({ onCommit, onCancel }));

    act(() => {
      result.current.startEditingCell(4, 2, 'Initial');
    });
    act(() => {
      result.current.cancelEditing();
    });

    expect(onCancel).toHaveBeenCalledWith(2, 4);
    expect(onCommit).not.toHaveBeenCalled();
    expect(result.current.isEditing).toBe(false);
  });

  it('manages validationError and isValidating flags', () => {
    const { result } = renderHook(() => useGridEditing());

    act(() => {
      result.current.setIsValidating(true);
      result.current.setValidationError('Required field');
    });

    expect(result.current.isValidating).toBe(true);
    expect(result.current.validationError).toBe('Required field');
  });
});
