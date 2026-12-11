import { describe, it, expect } from 'vitest';
import { initDefaultColumnPlugins } from '../../src/datagrid/columns/initPlugins';
import { ColumnTypeRegistry } from '../../src/datagrid/columns/ColumnTypeRegistry';

describe('initDefaultColumnPlugins', () => {
  const EXPECTED_COLUMN_TYPES = [
    'text',
    'number',
    'currency',
    'percent',
    'boolean',
    'switch',
    'date',
    'datetime',
    'time',
    'select',
    'dropdown',
    'multiselect',
    'lookup',
    'progress',
    'rating',
    'color',
    'email',
    'url',
    'phone',
    'sparkline',
    'action',
    'dropdownbutton',
    'object',
    'pdf',
    'rfi',
    'image',
  ];

  it('registers all built-in column plugins and is idempotent', () => {
    initDefaultColumnPlugins();
    const firstCount = ColumnTypeRegistry.getAll().length;
    initDefaultColumnPlugins();
    const secondCount = ColumnTypeRegistry.getAll().length;

    expect(firstCount).toBe(secondCount);
    for (const type of EXPECTED_COLUMN_TYPES) {
      expect(ColumnTypeRegistry.has(type), `Expected column plugin "${type}" to be registered`).toBe(true);
      const plugin = ColumnTypeRegistry.get(type);
      expect(typeof plugin.paint).toBe('function');
    }
  });
});
