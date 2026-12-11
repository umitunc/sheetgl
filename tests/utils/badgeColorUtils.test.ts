import { describe, it, expect } from 'vitest';
import {
  parseColorToRgb,
  rgbToHsl,
  hslToRgb,
  deriveDarkBadgeColors,
  resolveSelectBadgeColors,
  resolveOptionDotColor,
} from '../../src/datagrid/utils/badgeColorUtils';

describe('badgeColorUtils', () => {
  it('parses named colors, 3-digit hex, 6-digit hex, and rgb/rgba strings', () => {
    expect(parseColorToRgb('blue')).toEqual({ r: 59, g: 130, b: 246 });
    expect(parseColorToRgb('#f0a')).toEqual({ r: 255, g: 0, b: 170 });
    expect(parseColorToRgb('#10b981')).toEqual({ r: 16, g: 185, b: 129 });
    expect(parseColorToRgb('rgba(20, 40, 60, 0.5)')).toEqual({ r: 20, g: 40, b: 60 });
    expect(parseColorToRgb('')).toBeNull();
    expect(parseColorToRgb('not-a-color')).toBeNull();
  });

  it('round-trips rgb -> hsl -> rgb accurately', () => {
    const hsl = rgbToHsl(59, 130, 246);
    const back = hslToRgb(hsl.h, hsl.s, hsl.l);
    expect(Math.abs(back.r - 59)).toBeLessThanOrEqual(2);
    expect(Math.abs(back.g - 130)).toBeLessThanOrEqual(2);
    expect(Math.abs(back.b - 246)).toBeLessThanOrEqual(2);
  });

  it('derives dark badge colors for explicit dark tokens, chromatic light tokens, and neutral grays', () => {
    const explicit = deriveDarkBadgeColors({ darkBg: '#111827', darkFg: '#60A5FA' });
    expect(explicit.bg).toBe('#111827');
    expect(explicit.fg).toBe('#60A5FA');
    expect(explicit.border).toContain('rgba(');

    const chromatic = deriveDarkBadgeColors({ bg: '#DBEAFE', fg: '#1D4ED8' });
    expect(chromatic.bg).toContain('rgba(');
    expect(chromatic.fg).toMatch(/^#[0-9a-f]{6}$/i);

    const neutral = deriveDarkBadgeColors({ bg: '#F1F5F9', fg: '#475569' });
    expect(neutral.fg).toBe('#CBD5E1');
  });

  it('resolves select badge colors for light and dark themes', () => {
    const plain = resolveSelectBadgeColors({ value: 'a', label: 'A' }, false);
    expect(plain.isBadge).toBe(false);

    const lightBadge = resolveSelectBadgeColors(
      { value: 'ok', label: 'OK', bg: '#DCFCE7', fg: '#166534' },
      false
    );
    expect(lightBadge).toEqual({
      bg: '#DCFCE7',
      fg: '#166534',
      border: undefined,
      isBadge: true,
    });

    const darkBadge = resolveSelectBadgeColors(
      { value: 'ok', label: 'OK', bg: '#DCFCE7', fg: '#166534' },
      true
    );
    expect(darkBadge.isBadge).toBe(true);
    expect(darkBadge.bg).toContain('rgba(');
  });

  it('resolves option dot color with dark/light fallbacks', () => {
    expect(resolveOptionDotColor({ value: '1', label: '1' }, false)).toBe('#0284C7');
    expect(resolveOptionDotColor({ value: '1', label: '1' }, true)).toBe('#38BDF8');
    expect(resolveOptionDotColor({ value: '1', label: '1', darkFg: '#F43F5E' }, true)).toBe('#F43F5E');
  });
});
