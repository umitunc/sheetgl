// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToolBar, ToolBarProps } from '../../src/datagrid/ui/ToolBar';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { appleDark } from '../../src/datagrid/theme/presets/appleDark';
import { googleLight } from '../../src/datagrid/theme/presets/googleLight';
import { googleDark } from '../../src/datagrid/theme/presets/googleDark';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';
import type { IGridThemeTokens } from '../../src/datagrid/theme/IGridTheme';
import type { ColumnDef, GridToolbarCustomItem } from '../../src/datagrid/types/grid';

const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 60 },
  { id: 'name', title: 'Account', type: 'text', width: 160 },
  { id: 'status', title: 'Status', type: 'text', width: 120 },
];

function buildProps(overrides: Partial<ToolBarProps> = {}): ToolBarProps {
  return {
    theme: appleLight,
    locale: enUS,
    currentThemeName: 'apple-light',
    onThemeChange: vi.fn(),
    onLocaleChange: vi.fn(),
    searchKeyword: '',
    onSearchChange: vi.fn(),
    onExportCsv: vi.fn(),
    onExportExcel: vi.fn(),
    groups: ['status'],
    onToggleGroupColumn: vi.fn(),
    onExpandAllGroups: vi.fn(),
    onCollapseAllGroups: vi.fn(),
    availableColumns: columns,
    permissions: { mode: 'write', allowAdding: true, allowUpdating: true, allowDeleting: true },
    onPermissionsChange: vi.fn(),
    onAddRow: vi.fn(),
    onDuplicateRow: vi.fn(),
    onDeleteRow: vi.fn(),
    canUndo: true,
    canRedo: true,
    onUndo: vi.fn(),
    onRedo: vi.fn(),
    pendingChangesCount: 2,
    onSaveBatch: vi.fn(),
    onDiscardBatch: vi.fn(),
    onInspectBatchChanges: vi.fn(),
    selectedRowCount: 1,
    selectionMode: 'multiple',
    onSelectionModeChange: vi.fn(),
    activeFilterCount: 1,
    onClearAllFilters: vi.fn(),
    onUpdateToolbarConfig: vi.fn(),
    toolbarConfig: {
      visible: true,
      showSelectionModeSwitch: true,
    },
    ...overrides,
  };
}

describe('ToolBar Appearance (Quality Glass Mode vs Performance Default Mode)', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1400,
    });
  });

  it('defaults to performance mode with zero backdropFilter on all controls', () => {
    const { container } = render(<ToolBar {...buildProps()} />);
    const root = container.querySelector('[data-sheetgl-toolbar-appearance]') as HTMLElement;
    expect(root.getAttribute('data-sheetgl-toolbar-appearance')).toBe('default');

    const controls = container.querySelectorAll('[data-toolbar-appearance="default"]');
    expect(controls.length).toBeGreaterThan(10);

    controls.forEach((node) => {
      const el = node as HTMLElement;
      expect(el.style.backdropFilter).toBe('');
    });
  });

  it('inherits glass mode from theme.dom.buttonAppearance and applies uxigl custom glass tokens', () => {
    const uxiglGlassTheme: IGridThemeTokens = {
      ...appleLight,
      dom: {
        ...appleLight.dom,
        glassActive: true,
        buttonAppearance: 'glass',
        buttonGlassBg: 'rgba(240, 248, 255, 0.72)',
        buttonGlassBorder: 'rgba(14, 165, 233, 0.32)',
        buttonGlassHoverBg: 'rgba(240, 248, 255, 0.94)',
        buttonGlassShadow: '0 4px 14px rgba(14, 165, 233, 0.16)',
      },
    };

    const { container } = render(<ToolBar {...buildProps({ theme: uxiglGlassTheme })} />);
    const root = container.querySelector('[data-sheetgl-toolbar-appearance]') as HTMLElement;
    expect(root.getAttribute('data-sheetgl-toolbar-appearance')).toBe('glass');

    const addBtn = screen.getByTitle('Insert New Row');
    expect(addBtn.getAttribute('data-toolbar-appearance')).toBe('glass');
    expect(addBtn.style.backgroundColor).toBe('rgba(240, 248, 255, 0.72)');
    expect(addBtn.style.border).toContain('rgba(14, 165, 233, 0.32)');
    expect(addBtn.style.boxShadow).toContain('0 4px 14px rgba(14, 165, 233, 0.16)');
    expect(addBtn.style.backdropFilter).toContain('blur(');

    fireEvent.mouseEnter(addBtn);
    expect(addBtn.style.backgroundColor).toBe('rgba(240, 248, 255, 0.94)');

    const searchInput = container.querySelector('[data-sheetgl-search="true"]') as HTMLInputElement;
    expect(searchInput.getAttribute('data-toolbar-appearance')).toBe('glass');
    expect(searchInput.style.backdropFilter).toContain('blur(');
    fireEvent.focus(searchInput);
    expect(searchInput.style.backgroundColor).toBe('rgba(240, 248, 255, 0.94)');

    const selects = container.querySelectorAll('select[data-toolbar-appearance="glass"]');
    expect(selects.length).toBeGreaterThanOrEqual(4);
    selects.forEach((selectEl) => {
      expect((selectEl as HTMLElement).style.backdropFilter).toContain('blur(');
    });
  });

  it('inherits glass mode from theme.dom.glassActive when buttonAppearance is omitted and allows toolbarConfig override', () => {
    const glassOnlyTheme: IGridThemeTokens = {
      ...appleDark,
      dom: {
        ...appleDark.dom,
        glassActive: true,
      },
    };

    const { container, rerender } = render(<ToolBar {...buildProps({ theme: glassOnlyTheme })} />);
    expect(
      container.querySelector('[data-sheetgl-toolbar-appearance="glass"]')
    ).not.toBeNull();

    rerender(
      <ToolBar
        {...buildProps({
          theme: glassOnlyTheme,
          toolbarConfig: { visible: true, appearance: 'default' },
        })}
      />
    );
    const root = container.querySelector('[data-sheetgl-toolbar-appearance]') as HTMLElement;
    expect(root.getAttribute('data-sheetgl-toolbar-appearance')).toBe('default');
    expect(root.style.backdropFilter).toBe('none');
    expect(screen.getByTitle('Insert New Row').style.backdropFilter).toBe('');
  });

  it('supports glass mode override on all built-in presets with safe fallback tokens', () => {
    for (const preset of [appleLight, appleDark, googleLight, googleDark]) {
      const { container, unmount } = render(
        <ToolBar
          {...buildProps({
            theme: preset,
            toolbarConfig: { visible: true, appearance: 'glass' },
          })}
        />
      );
      const addBtn = screen.getByTitle('Insert New Row');
      expect(addBtn.getAttribute('data-toolbar-appearance')).toBe('glass');
      expect(addBtn.style.backdropFilter).toContain('blur(');
      expect(addBtn.style.boxShadow).toContain('inset 0 1px 0');
      expect(container.querySelector('[data-sheetgl-search="true"]')?.getAttribute('data-toolbar-appearance')).toBe('glass');
      unmount();
    }
  });

  it.each([
    { label: 'Light', theme: appleLight },
    { label: 'Dark', theme: appleDark },
  ])('differentiates passive, active tab, primary, danger, and success custom items in $label glass mode', ({ theme }) => {
    const customItems: GridToolbarCustomItem[] = [
      { id: 'tab-passive', label: 'All Records', icon: 'list', variant: 'default', onClick: vi.fn() },
      { id: 'tab-active', label: 'Pending Only', icon: 'schedule', variant: 'default', active: true, onClick: vi.fn() },
      { id: 'cta-primary', label: 'Sync ERP', icon: 'sync', variant: 'primary', onClick: vi.fn() },
      { id: 'cta-danger', label: 'Purge', icon: 'delete_forever', variant: 'danger', onClick: vi.fn() },
      { id: 'cta-success', label: 'Approve', icon: 'check_circle', variant: 'success', onClick: vi.fn() },
    ];

    const { container } = render(
      <ToolBar
        {...buildProps({
          theme,
          toolbarConfig: { visible: true, appearance: 'glass', customItems },
        })}
      />
    );

    const passiveBtn = container.querySelector('[data-toolbar-custom-id="tab-passive"]') as HTMLButtonElement;
    const activeBtn = container.querySelector('[data-toolbar-custom-id="tab-active"]') as HTMLButtonElement;
    const primaryBtn = container.querySelector('[data-toolbar-custom-id="cta-primary"]') as HTMLButtonElement;
    const dangerBtn = container.querySelector('[data-toolbar-custom-id="cta-danger"]') as HTMLButtonElement;
    const successBtn = container.querySelector('[data-toolbar-custom-id="cta-success"]') as HTMLButtonElement;

    expect(passiveBtn.getAttribute('data-toolbar-tone')).toBe('default');
    expect(activeBtn.getAttribute('data-toolbar-tone')).toBe('active');
    expect(activeBtn.getAttribute('data-active')).toBe('true');
    expect(activeBtn.getAttribute('aria-pressed')).toBe('true');
    expect(activeBtn.style.backgroundColor).not.toBe(passiveBtn.style.backgroundColor);
    expect(activeBtn.style.border).not.toBe(passiveBtn.style.border);
    expect(activeBtn.style.color).toBe('rgb(255, 255, 255)');

    expect(primaryBtn.getAttribute('data-toolbar-tone')).toBe('primary');
    expect(primaryBtn.style.color).toBe('rgb(255, 255, 255)');
    expect(dangerBtn.getAttribute('data-toolbar-tone')).toBe('danger');
    expect(dangerBtn.style.color).not.toBe(passiveBtn.style.color);
    expect(successBtn.getAttribute('data-toolbar-tone')).toBe('success');
    expect(successBtn.style.color).not.toBe(dangerBtn.style.color);
  });

  it('invokes toolbarConfig.renderCustomItem hook with item and defaultNode', () => {
    const onClick = vi.fn();
    const renderCustomItem = vi.fn((item: GridToolbarCustomItem, defaultNode: React.ReactNode) => (
      <span data-testid={`wrapped-${item.id}`}>{defaultNode}</span>
    ));

    render(
      <ToolBar
        {...buildProps({
          toolbarConfig: {
            visible: true,
            appearance: 'glass',
            customItems: [
              { id: 'custom-hook', label: 'Export PDF', icon: 'picture_as_pdf', onClick },
            ],
            renderCustomItem,
          },
        })}
      />
    );

    expect(renderCustomItem).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('wrapped-custom-hook')).toBeDefined();

    fireEvent.click(screen.getByText('Export PDF'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
