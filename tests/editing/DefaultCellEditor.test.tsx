// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { DefaultCellEditor } from '../../src/datagrid/editing/DefaultCellEditor';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';

describe('DefaultCellEditor', () => {
  const baseProps = {
    value: 'Hello',
    column: { id: 'name', title: 'Name', type: 'text' as const, width: 120 },
    theme: appleLight,
    locale: enUS,
    rect: { x: 10, y: 20, width: 120, height: 32 },
    onCommit: vi.fn(),
    onCancel: vi.fn(),
  };

  it('renders input with initial value and commits down on Enter', () => {
    const onCommit = vi.fn();
    const { container } = render(<DefaultCellEditor {...baseProps} onCommit={onCommit} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('Hello');

    fireEvent.change(input, { target: { value: 'World' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith('World', 'down');
  });

  it('uses initialChar when triggered by typing and commits right on Tab', () => {
    const onCommit = vi.fn();
    const { container } = render(
      <DefaultCellEditor {...baseProps} initialChar="X" onCommit={onCommit} />
    );
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('X');

    fireEvent.keyDown(input, { key: 'Tab' });
    expect(onCommit).toHaveBeenCalledWith('X', 'right');
  });

  it('cancels on Escape and guards against double commit on subsequent blur', () => {
    const onCommit = vi.fn();
    const onCancel = vi.fn();
    const { container } = render(
      <DefaultCellEditor {...baseProps} onCommit={onCommit} onCancel={onCancel} />
    );
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.keyDown(input, { key: 'Escape' });
    fireEvent.blur(input);

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('supports Shift+Enter (up) and Shift+Tab (left)', () => {
    const onCommitUp = vi.fn();
    const { container: c1 } = render(<DefaultCellEditor {...baseProps} onCommit={onCommitUp} />);
    fireEvent.keyDown(c1.querySelector('input')!, { key: 'Enter', shiftKey: true });
    expect(onCommitUp).toHaveBeenCalledWith('Hello', 'up');

    const onCommitLeft = vi.fn();
    const { container: c2 } = render(<DefaultCellEditor {...baseProps} onCommit={onCommitLeft} />);
    fireEvent.keyDown(c2.querySelector('input')!, { key: 'Tab', shiftKey: true });
    expect(onCommitLeft).toHaveBeenCalledWith('Hello', 'left');
  });
});
