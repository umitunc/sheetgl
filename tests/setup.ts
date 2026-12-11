import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Silence jsdom's "Not implemented: HTMLCanvasElement's getContext()" stderr noise
// while preserving null-context headless fallback semantics tested by ColumnManager.test.ts.
if (typeof HTMLCanvasElement !== 'undefined') {
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
    configurable: true,
    writable: true,
    value: vi.fn(() => null),
  });
}
