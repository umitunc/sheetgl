import { describe, it, expect } from 'vitest';
import { GeometryEngine } from '../../src/datagrid/core/GeometryEngine';
import type { ColumnDef } from '../../src/datagrid/types/grid';

const cols: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 80 },
  { id: 'name', title: 'Name', type: 'text', width: 200 },
];

describe('GeometryEngine — Master-Detail & Variable Row Heights', () => {
  it('computes cumulative row offsets and total height in O(log N) with custom row heights', () => {
    const engine = new GeometryEngine(cols, 34, 38);
    engine.recalculateRowOffsets(5);

    expect(engine.getTotalHeight(5)).toBe(5 * 34);
    expect(engine.getRowOffset(0)).toBe(0);
    expect(engine.getRowOffset(2)).toBe(68);
    expect(engine.getRowOffset(4)).toBe(136);

    // Expand row 1 with a 160px detail panel (total height = 34 + 160 = 194)
    engine.setRowHeight(1, 194);
    engine.recalculateRowOffsets(5);

    expect(engine.getRowHeight(1)).toBe(194);
    expect(engine.getRowHeight(2)).toBe(34);
    expect(engine.getRowOffset(0)).toBe(0);
    expect(engine.getRowOffset(1)).toBe(34);
    expect(engine.getRowOffset(2)).toBe(34 + 194);
    expect(engine.getRowOffset(4)).toBe(34 + 194 + 34 + 34);
    expect(engine.getTotalHeight(5)).toBe(4 * 34 + 194);
  });

  it('clears custom row heights and restores uniform row offsets', () => {
    const engine = new GeometryEngine(cols, 34, 38);
    engine.setRowHeight(2, 200);
    expect(engine.getCustomRowHeights().get(2)).toBe(200);

    engine.clearCustomRowHeights();
    engine.recalculateRowOffsets(4);

    expect(engine.getCustomRowHeights().size).toBe(0);
    expect(engine.getRowHeight(2)).toBe(34);
    expect(engine.getTotalHeight(4)).toBe(4 * 34);
  });

  it('recalculates rowOffsets and defaultRowHeight when setDefaultRowHeight is called', () => {
    const engine = new GeometryEngine(cols, 34, 38);
    engine.recalculateRowOffsets(4);
    expect(engine.getRowOffset(2)).toBe(68);
    expect(engine.getTotalHeight(4)).toBe(136);

    engine.setDefaultRowHeight(60);
    expect(engine.rowHeight).toBe(60);
    expect(engine.defaultRowHeight).toBe(60);
    expect(engine.getRowHeight(0)).toBe(60);
    expect(engine.getRowOffset(1)).toBe(60);
    expect(engine.getRowOffset(2)).toBe(120);
    expect(engine.getTotalHeight(4)).toBe(240);
  });
});
