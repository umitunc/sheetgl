/**
 * Dependency Inversion (DIP) abstraction for persisting grid UI state
 * (sort rules, filters, column layout, etc.) without hard-coupling to window.localStorage.
 */
export interface IStorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const browserLocalStorageAdapter: IStorageAdapter = {
  getItem(key: string): string | null {
    try {
      if (typeof localStorage === 'undefined') return null;
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key: string, value: string): void {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(key, value);
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  },
  removeItem(key: string): void {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};
