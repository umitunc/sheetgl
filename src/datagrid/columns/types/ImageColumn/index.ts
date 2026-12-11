import { CellPaintContext, IColumnTypePlugin } from '../../IColumnTypePlugin';

interface CachedImageEntry {
  status: 'loading' | 'loaded' | 'error';
  img: HTMLImageElement;
  listeners: Set<() => void>;
}

const MAX_IMAGE_CACHE_SIZE = 500;
const imageCache = new Map<string, CachedImageEntry>();

export function clearImageColumnCache(): void {
  imageCache.clear();
}

function getOrLoadImage(src: string, onRequestRender?: () => void): CachedImageEntry | null {
  if (typeof Image === 'undefined') return null;

  const existing = imageCache.get(src);
  if (existing) {
    // Refresh LRU order
    imageCache.delete(src);
    imageCache.set(src, existing);
    if (existing.status === 'loading' && onRequestRender) {
      existing.listeners.add(onRequestRender);
    }
    return existing;
  }

  if (imageCache.size >= MAX_IMAGE_CACHE_SIZE) {
    const oldestKey = imageCache.keys().next().value;
    if (oldestKey !== undefined) {
      imageCache.delete(oldestKey);
    }
  }

  const img = new Image();
  const entry: CachedImageEntry = {
    status: 'loading',
    img,
    listeners: new Set<() => void>(),
  };

  if (onRequestRender) {
    entry.listeners.add(onRequestRender);
  }

  const notifyListeners = () => {
    const callbacks = Array.from(entry.listeners);
    entry.listeners.clear();
    for (const cb of callbacks) {
      try {
        cb();
      } catch {
        // Ignore render callback errors from unmounted grids
      }
    }
  };

  img.onload = () => {
    entry.status = img.naturalWidth > 0 && img.naturalHeight > 0 ? 'loaded' : 'error';
    notifyListeners();
  };

  img.onerror = () => {
    entry.status = 'error';
    notifyListeners();
  };

  // Only set crossOrigin for external HTTP(S) URLs; data: and blob: URLs do not need it
  if (/^https?:\/\//i.test(src)) {
    img.crossOrigin = 'anonymous';
  }

  imageCache.set(src, entry);
  img.src = src;

  // Handle synchronously cached images (e.g. instant data URLs in some engines)
  if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
    entry.status = 'loaded';
    entry.listeners.clear();
  }

  return entry;
}

function traceShapePath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  shape: 'circle' | 'rounded' | 'square'
): void {
  ctx.beginPath();
  if (shape === 'circle') {
    const r = size / 2;
    ctx.arc(x + r, y + r, r, 0, Math.PI * 2);
    return;
  }
  if (shape === 'square') {
    ctx.rect(x, y, size, size);
    return;
  }
  const radius = Math.min(6, size / 4);
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, size, size, radius);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + size, y, x + size, y + size, radius);
    ctx.arcTo(x + size, y + size, x, y + size, radius);
    ctx.arcTo(x, y + size, x, y, radius);
    ctx.arcTo(x, y, x + size, y, radius);
    ctx.closePath();
  }
}

export function paintImage({
  ctx,
  value,
  column,
  theme,
  x,
  y,
  width,
  height,
  onRequestRender,
}: CellPaintContext<string>): void {
  const src = typeof value === 'string' ? value.trim() : '';
  if (!src) return;

  const padY = 4;
  const padX = 6;
  const size = Math.max(12, Math.min(width - padX * 2, height - padY * 2));
  const align = column.align ?? 'center';
  const drawX =
    align === 'left'
      ? x + padX
      : align === 'right'
        ? x + width - padX - size
        : x + (width - size) / 2;
  const drawY = y + (height - size) / 2;
  const shape = column.imageShape ?? 'rounded';
  const fit = column.imageFit ?? 'cover';

  const entry = getOrLoadImage(src, onRequestRender);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();

  if (!entry || entry.status === 'loading') {
    traceShapePath(ctx, drawX, drawY, size, shape);
    ctx.fillStyle = theme.isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(148, 163, 184, 0.22)';
    ctx.fill();
    ctx.restore();
    return;
  }

  if (entry.status === 'error') {
    traceShapePath(ctx, drawX, drawY, size, shape);
    ctx.fillStyle = theme.isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(148, 163, 184, 0.16)';
    ctx.fill();
    ctx.strokeStyle = theme.isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = theme.canvas.rowNumberText;
    ctx.font = `600 ${Math.max(9, Math.floor(size * 0.45))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('!', drawX + size / 2, drawY + size / 2 + 0.5);
    ctx.restore();
    return;
  }

  const { img } = entry;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;

  ctx.save();
  traceShapePath(ctx, drawX, drawY, size, shape);
  ctx.clip();

  if (fit === 'contain') {
    const scale = Math.min(size / nw, size / nh);
    const dw = nw * scale;
    const dh = nh * scale;
    const dx = drawX + (size - dw) / 2;
    const dy = drawY + (size - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    // Center-crop cover
    const imgAspect = nw / nh;
    let sx = 0;
    let sy = 0;
    let sw = nw;
    let sh = nh;

    if (imgAspect > 1) {
      sw = nh;
      sx = (nw - sw) / 2;
    } else if (imgAspect < 1) {
      sh = nw;
      sy = (nh - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, drawX, drawY, size, size);
  }
  ctx.restore();

  // Subtle crisp border
  traceShapePath(ctx, drawX, drawY, size, shape);
  ctx.strokeStyle = theme.isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

export const ImageColumnPlugin: IColumnTypePlugin<string> = {
  type: 'image',
  paint: paintImage,

  parseClipboard(text) {
    return text.trim();
  },

  formatClipboard(value) {
    return typeof value === 'string' ? value : '';
  },

  comparator(a, b) {
    const hasA = typeof a === 'string' && a.trim().length > 0 ? 1 : 0;
    const hasB = typeof b === 'string' && b.trim().length > 0 ? 1 : 0;
    return hasA - hasB;
  },
};
