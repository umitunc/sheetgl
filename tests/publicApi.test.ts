import { describe, it, expect } from 'vitest';
import * as SheetGLPackage from '../src/datagrid/index';

describe('SheetGL Public API Contract (src/datagrid/index.ts)', () => {
  it('exports core components, stores, registries, engines, and hooks', () => {
    expect(SheetGLPackage.SheetGL).toBeDefined();
    expect(typeof SheetGLPackage.SHEETGL_VERSION).toBe('string');
    expect(SheetGLPackage.LocalDataStore).toBeDefined();
    expect(SheetGLPackage.RemoteDataStore).toBeDefined();
    expect(SheetGLPackage.BlockCache).toBeDefined();
    expect(SheetGLPackage.ColumnTypeRegistry).toBeDefined();
    expect(SheetGLPackage.initDefaultColumnPlugins).toBeTypeOf('function');
    expect(SheetGLPackage.CellEditorRegistry).toBeDefined();
    expect(SheetGLPackage.DefaultCellEditor).toBeDefined();
    expect(SheetGLPackage.ThemeEngine).toBeDefined();
    expect(SheetGLPackage.ColumnColorEngine).toBeDefined();
    expect(SheetGLPackage.LocaleEngine).toBeDefined();
    expect(SheetGLPackage.ValidationEngine).toBeDefined();
    expect(SheetGLPackage.FilterEngine).toBeDefined();
    expect(SheetGLPackage.StreamingEngine).toBeDefined();
    expect(SheetGLPackage.useGridSelection).toBeTypeOf('function');
    expect(SheetGLPackage.useGridGeometry).toBeTypeOf('function');
    expect(SheetGLPackage.useGridEditing).toBeTypeOf('function');
    expect(SheetGLPackage.ImageColumnPlugin).toBeDefined();
    expect(SheetGLPackage.clearImageColumnCache).toBeTypeOf('function');
  });
});
