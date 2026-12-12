/**
 * Helpers for handling ancestor CSS `zoom` (e.g. root display scaling) and CSS transforms
 * consistently across Canvas rendering, pointer hit-testing, drag deltas, and fixed popovers.
 */

export interface CssScale2D {
  scaleX: number;
  scaleY: number;
}

/**
 * Returns the active root document CSS zoom factor (1 when unscaled).
 * Reads `--uxu-display-scale` if present, falling back to `getComputedStyle(document.documentElement).zoom`.
 */
export function getRootCssZoom(): number {
  if (typeof document === 'undefined' || typeof window === 'undefined') return 1;

  const rawVar = document.documentElement.style.getPropertyValue('--uxu-display-scale');
  if (rawVar) {
    const parsedVar = parseFloat(rawVar);
    if (Number.isFinite(parsedVar) && parsedVar > 0) {
      return Math.abs(parsedVar - 1) < 0.005 ? 1 : parsedVar;
    }
  }

  const computed = window.getComputedStyle(document.documentElement) as CSSStyleDeclaration & {
    zoom?: string;
  };
  const rawZoom = computed?.zoom;
  if (rawZoom && rawZoom !== 'normal') {
    const parsedZoom = parseFloat(rawZoom);
    if (Number.isFinite(parsedZoom) && parsedZoom > 0) {
      return Math.abs(parsedZoom - 1) < 0.005 ? 1 : parsedZoom;
    }
  }

  return 1;
}

/**
 * Measures the effective visual scale of an element by comparing its visual bounding rect
 * against its logical CSS layout box (`offsetWidth`/`clientWidth`).
 * Works reliably with both CSS `zoom` and `transform: scale(...)`.
 */
export function getElementCssScale(el: HTMLElement | null | undefined): CssScale2D {
  if (!el) {
    const z = getRootCssZoom();
    return { scaleX: z, scaleY: z };
  }

  const rect = el.getBoundingClientRect();
  const logicalW = el.offsetWidth || el.clientWidth;
  const logicalH = el.offsetHeight || el.clientHeight;

  if (logicalW <= 0 || logicalH <= 0 || rect.width <= 0 || rect.height <= 0) {
    const z = getRootCssZoom();
    return { scaleX: z, scaleY: z };
  }

  const rawX = rect.width / logicalW;
  const rawY = rect.height / logicalH;

  return {
    scaleX: !Number.isFinite(rawX) || rawX <= 0 || Math.abs(rawX - 1) < 0.005 ? 1 : rawX,
    scaleY: !Number.isFinite(rawY) || rawY <= 0 || Math.abs(rawY - 1) < 0.005 ? 1 : rawY,
  };
}

/**
 * Converts viewport pointer coordinates (`clientX`, `clientY`) into logical CSS coordinates
 * relative to the given element's top-left corner.
 */
export function toElementLocalPoint(
  el: HTMLElement,
  clientX: number,
  clientY: number
): { x: number; y: number; scaleX: number; scaleY: number; rect: DOMRect } {
  const rect = el.getBoundingClientRect();
  const { scaleX, scaleY } = getElementCssScale(el);
  return {
    x: (clientX - rect.left) / scaleX,
    y: (clientY - rect.top) / scaleY,
    scaleX,
    scaleY,
    rect,
  };
}

/**
 * Returns the logical (unzoomed) viewport dimensions for `position: fixed` overlays
 * positioned inside a zoomed root document.
 */
export function getLogicalViewportSize(fallbackW = 1000, fallbackH = 800): {
  width: number;
  height: number;
  zoom: number;
} {
  const zoom = getRootCssZoom();
  if (typeof window === 'undefined') {
    return { width: fallbackW, height: fallbackH, zoom };
  }
  return {
    width: window.innerWidth / zoom,
    height: window.innerHeight / zoom,
    zoom,
  };
}
