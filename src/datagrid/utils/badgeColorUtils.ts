import { SelectOption } from '../types/grid';

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface Hsl {
  h: number;
  s: number;
  l: number;
}

const NAMED_COLORS: Record<string, Rgb> = {
  green: { r: 22, g: 163, b: 74 },
  emerald: { r: 16, g: 185, b: 129 },
  teal: { r: 20, g: 184, b: 166 },
  cyan: { r: 6, g: 182, b: 212 },
  sky: { r: 14, g: 165, b: 233 },
  blue: { r: 59, g: 130, b: 246 },
  indigo: { r: 99, g: 102, b: 241 },
  violet: { r: 139, g: 92, b: 246 },
  purple: { r: 168, g: 85, b: 247 },
  pink: { r: 236, g: 72, b: 153 },
  rose: { r: 244, g: 63, b: 94 },
  red: { r: 239, g: 68, b: 68 },
  orange: { r: 249, g: 115, b: 22 },
  amber: { r: 245, g: 158, b: 11 },
  yellow: { r: 234, g: 179, b: 8 },
  slate: { r: 100, g: 116, b: 139 },
  gray: { r: 107, g: 114, b: 128 },
  grey: { r: 107, g: 114, b: 128 },
};

export function parseColorToRgb(color?: string): Rgb | null {
  if (!color) return null;
  const trimmed = color.trim().toLowerCase();
  if (!trimmed) return null;

  if (NAMED_COLORS[trimmed]) {
    return NAMED_COLORS[trimmed];
  }

  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      const r = parseInt(hex[0] + hex[0], 16);
      const g = parseInt(hex[1] + hex[1], 16);
      const b = parseInt(hex[2] + hex[2], 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return { r, g, b };
      }
    } else if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return { r, g, b };
      }
    }
    return null;
  }

  const rgbMatch = trimmed.match(
    /^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})/
  );
  if (rgbMatch) {
    const r = Math.min(255, Number(rgbMatch[1]));
    const g = Math.min(255, Number(rgbMatch[2]));
    const b = Math.min(255, Number(rgbMatch[3]));
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return { r, g, b };
    }
  }

  return null;
}

export function rgbToHsl(r: number, g: number, b: number): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  switch (max) {
    case rn:
      h = (gn - bn) / d + (gn < bn ? 6 : 0);
      break;
    case gn:
      h = (bn - rn) / d + 2;
      break;
    case bn:
      h = (rn - gn) / d + 4;
      break;
  }
  return { h: (h * 60) % 360, s, l };
}

export function hslToRgb(h: number, s: number, l: number): Rgb {
  const hn = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255),
  };
}

function rgbToHex({ r, g, b }: Rgb): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

const DEFAULT_DARK_NEUTRAL = {
  bg: 'rgba(148, 163, 184, 0.18)',
  fg: '#CBD5E1',
  border: 'rgba(148, 163, 184, 0.30)',
};

/**
 * Light-mode hex/rgb badge renklerini (bg/fg) Dark Mode için otomatik olarak
 * yüksek kontrastlı yarı saydam rozet paletine dönüştürür.
 */
export function deriveDarkBadgeColors(
  opt: Pick<SelectOption, 'bg' | 'fg' | 'darkBg' | 'darkFg'>,
  fallback: { bg: string; fg: string; border?: string } = DEFAULT_DARK_NEUTRAL
): { bg: string; fg: string; border?: string } {
  // 1. Kullanıcı hem darkBg hem darkFg tanımladıysa birebir kullan
  if (opt.darkBg && opt.darkFg) {
    const fgRgb = parseColorToRgb(opt.darkFg);
    return {
      bg: opt.darkBg,
      fg: opt.darkFg,
      border: fgRgb ? `rgba(${fgRgb.r}, ${fgRgb.g}, ${fgRgb.b}, 0.28)` : undefined,
    };
  }

  // 2. Yalnızca darkFg verildiyse yarı saydam darkBg türet
  if (opt.darkFg && !opt.darkBg) {
    const fgRgb = parseColorToRgb(opt.darkFg);
    if (fgRgb) {
      return {
        bg: `rgba(${fgRgb.r}, ${fgRgb.g}, ${fgRgb.b}, 0.18)`,
        fg: opt.darkFg,
        border: `rgba(${fgRgb.r}, ${fgRgb.g}, ${fgRgb.b}, 0.32)`,
      };
    }
    return {
      bg: fallback.bg,
      fg: opt.darkFg,
      border: fallback.border,
    };
  }

  // 3. Yalnızca darkBg verildiyse (darkFg yok)
  if (opt.darkBg && !opt.darkFg) {
    const bgRgb = parseColorToRgb(opt.darkBg);
    const bgHsl = bgRgb ? rgbToHsl(bgRgb.r, bgRgb.g, bgRgb.b) : null;
    // darkBg koyuysa açık metin kullan
    if (!bgHsl || bgHsl.l < 0.5) {
      return {
        bg: opt.darkBg,
        fg: '#F5F5F7',
        border: 'rgba(255, 255, 255, 0.14)',
      };
    }
  }

  // 4. Sadece light-mode bg / fg verilmişse:
  const bgRgb = parseColorToRgb(opt.bg);
  const fgRgb = parseColorToRgb(opt.fg);
  const bgHsl = bgRgb ? rgbToHsl(bgRgb.r, bgRgb.g, bgRgb.b) : null;
  const fgHsl = fgRgb ? rgbToHsl(fgRgb.r, fgRgb.g, fgRgb.b) : null;

  // Eğer verilen bg zaten koyu bir renkse (ör. #1e293b) doğrudan koru, fg okunaklı olsun
  if (bgHsl && bgHsl.l < 0.32 && opt.bg) {
    return {
      bg: opt.bg,
      fg: fgHsl && fgHsl.l >= 0.65 && opt.fg ? opt.fg : '#F5F5F7',
      border: 'rgba(255, 255, 255, 0.14)',
    };
  }

  // Renk tonunu (hue) önce fg'den (verilmişse), yoksa bg'den al
  const sourceRgb = fgRgb || bgRgb;
  const sourceHsl = fgHsl || bgHsl;

  if (!sourceRgb || !sourceHsl) {
    return fallback;
  }

  // Nötr gri / slate rozetler: düşük doygunluk (Tailwind slate-600 ~0.19) veya düşük chroma (near-white #f1f5f9)
  const chroma = Math.max(sourceRgb.r, sourceRgb.g, sourceRgb.b) - Math.min(sourceRgb.r, sourceRgb.g, sourceRgb.b);
  if (sourceHsl.s < 0.22 || chroma < 24) {
    return DEFAULT_DARK_NEUTRAL;
  }

  // Kromatik renk: Dark zemin üzerinde yüksek okunabilirlik için canlı pastel fg + yarı saydam bg
  const { h, s } = sourceHsl;
  let targetL = 0.72;
  if (h >= 210 && h <= 275) {
    // Mavi / indigo / mor tonları algısal olarak koyu görünür, biraz daha açık tut
    targetL = 0.76;
  } else if (h >= 42 && h <= 190) {
    // Sarı / amber / yeşil / turkuaz tonları algısal olarak parlaktır
    targetL = 0.68;
  }
  const targetS = Math.min(0.92, Math.max(0.62, s));
  const vividRgb = hslToRgb(h, targetS, targetL);

  return {
    bg: `rgba(${vividRgb.r}, ${vividRgb.g}, ${vividRgb.b}, 0.18)`,
    fg: rgbToHex(vividRgb),
    border: `rgba(${vividRgb.r}, ${vividRgb.g}, ${vividRgb.b}, 0.32)`,
  };
}

export function resolveSelectBadgeColors(
  opt: SelectOption,
  isDark: boolean
): { bg?: string; fg?: string; border?: string; isBadge: boolean } {
  if (!opt.bg && !opt.darkBg) {
    return { isBadge: false };
  }

  if (isDark) {
    const dark = deriveDarkBadgeColors(opt);
    return {
      bg: dark.bg,
      fg: dark.fg,
      border: dark.border,
      isBadge: true,
    };
  }

  return {
    bg: opt.bg,
    fg: opt.fg || '#1D1D1F',
    border: undefined,
    isBadge: true,
  };
}

export function resolveOptionDotColor(
  opt: SelectOption,
  isDark: boolean,
  defaultLight = '#0284C7',
  defaultDark = '#38BDF8'
): string {
  if (!isDark) {
    return opt.fg || opt.bg || defaultLight;
  }
  if (opt.darkFg) {
    return opt.darkFg;
  }
  if (opt.fg || opt.bg || opt.darkBg) {
    return deriveDarkBadgeColors(opt, { bg: '', fg: defaultDark }).fg;
  }
  return defaultDark;
}
