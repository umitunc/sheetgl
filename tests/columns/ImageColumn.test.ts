import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { initDefaultColumnPlugins } from '../../src/datagrid/columns/initPlugins';
import { ColumnTypeRegistry } from '../../src/datagrid/columns/ColumnTypeRegistry';
import { ImageColumnPlugin, clearImageColumnCache } from '../../src/datagrid/columns/types/ImageColumn';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { trTR } from '../../src/datagrid/i18n/locales/trTR';

function createMockCtx() {
  return {
    save: vi.fn(),
    restore: vi.fn(),
    beginPath: vi.fn(),
    rect: vi.fn(),
    arc: vi.fn(),
    roundRect: vi.fn(),
    clip: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    drawImage: vi.fn(),
    fillText: vi.fn(),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
  } as unknown as CanvasRenderingContext2D;
}

describe('ImageColumnPlugin', () => {
  const OriginalImage = globalThis.Image;

  beforeEach(() => {
    clearImageColumnCache();
  });

  afterEach(() => {
    globalThis.Image = OriginalImage;
  });

  it('is registered as image column type', () => {
    initDefaultColumnPlugins();
    const plugin = ColumnTypeRegistry.get('image');
    expect(plugin.type).toBe('image');
  });

  it('does not paint anything for empty or nullish values', () => {
    const ctx = createMockCtx();
    for (const emptyVal of ['', null, undefined, '   ']) {
      ImageColumnPlugin.paint({
        ctx,
        value: emptyVal as any,
        column: { id: 'photoDataUrl', title: 'Foto', type: 'image', width: 52 },
        theme: appleLight,
        locale: trTR,
        x: 0,
        y: 0,
        width: 52,
        height: 36,
        isSelected: false,
        isHovered: false,
      });
    }
    expect(ctx.drawImage).not.toHaveBeenCalled();
    expect(ctx.fill).not.toHaveBeenCalled();
  });

  it('triggers onRequestRender on image load and draws thumbnail on repaint', () => {
    const createdImages: any[] = [];
    class MockImage {
      src = '';
      crossOrigin = '';
      complete = false;
      naturalWidth = 0;
      naturalHeight = 0;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor() {
        createdImages.push(this);
      }
    }
    globalThis.Image = MockImage as unknown as typeof Image;

    const ctx = createMockCtx();
    const onRequestRender = vi.fn();
    const dataUrl =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const col = {
      id: 'photoDataUrl',
      title: 'Foto',
      type: 'image' as const,
      width: 52,
      imageShape: 'circle' as const,
    };

    ImageColumnPlugin.paint({
      ctx,
      value: dataUrl,
      column: col,
      theme: appleLight,
      locale: trTR,
      x: 0,
      y: 0,
      width: 52,
      height: 36,
      isSelected: false,
      isHovered: false,
      onRequestRender,
    });

    expect(createdImages).toHaveLength(1);
    expect(createdImages[0].src).toBe(dataUrl);
    expect(ctx.drawImage).not.toHaveBeenCalled();

    createdImages[0].complete = true;
    createdImages[0].naturalWidth = 100;
    createdImages[0].naturalHeight = 100;
    createdImages[0].onload?.();

    expect(onRequestRender).toHaveBeenCalledTimes(1);

    ImageColumnPlugin.paint({
      ctx,
      value: dataUrl,
      column: col,
      theme: appleLight,
      locale: trTR,
      x: 0,
      y: 0,
      width: 52,
      height: 36,
      isSelected: false,
      isHovered: false,
      onRequestRender,
    });

    expect(ctx.drawImage).toHaveBeenCalledTimes(1);
    expect(ctx.arc).toHaveBeenCalled();
  });

  it('handles broken image error gracefully without crashing', () => {
    const createdImages: any[] = [];
    class MockImage {
      src = '';
      crossOrigin = '';
      complete = false;
      naturalWidth = 0;
      naturalHeight = 0;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor() {
        createdImages.push(this);
      }
    }
    globalThis.Image = MockImage as unknown as typeof Image;

    const ctx = createMockCtx();
    const onRequestRender = vi.fn();
    const col = { id: 'avatar', title: 'Avatar', type: 'image' as const, width: 52 };

    ImageColumnPlugin.paint({
      ctx,
      value: 'https://invalid.example/broken.png',
      column: col,
      theme: appleLight,
      locale: trTR,
      x: 0,
      y: 0,
      width: 52,
      height: 36,
      isSelected: false,
      isHovered: false,
      onRequestRender,
    });

    createdImages[0].onerror?.();
    expect(ctx.drawImage).not.toHaveBeenCalled();
  });
});
