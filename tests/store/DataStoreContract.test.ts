import { describe, it, expect, vi } from 'vitest';
import { IDataStore } from '../../src/datagrid/types/store';
import { LocalDataStore } from '../../src/datagrid/data/LocalDataStore';
import { RemoteDataStore } from '../../src/datagrid/data/RemoteDataStore';
import { ServerSideRowStore } from '../../src/datagrid/store/ServerSideRowStore';

interface StoreFactory {
  name: string;
  isRemote: boolean;
  create: () => Promise<IDataStore>;
}

const SAMPLE_ROWS = [
  { id: 1, name: 'Alice', score: 90, dept: 'Engineering' },
  { id: 2, name: 'Bob', score: 75, dept: 'Design' },
  { id: 3, name: 'Charlie', score: 85, dept: 'Engineering' },
];

const factories: StoreFactory[] = [
  {
    name: 'LocalDataStore',
    isRemote: false,
    create: async () => new LocalDataStore({ data: SAMPLE_ROWS.map((r) => ({ ...r })), keyField: 'id' }),
  },
  {
    name: 'RemoteDataStore',
    isRemote: true,
    create: async () => {
      const store = new RemoteDataStore({
        keyField: 'id',
        blockSize: 50,
        load: async () => ({
          data: SAMPLE_ROWS.map((r) => ({ ...r })),
          totalCount: SAMPLE_ROWS.length,
        }),
        update: async () => {},
        commit: async () => {},
      });
      await store.ensureRange(0, 2);
      await new Promise((r) => setTimeout(r, 20));
      return store;
    },
  },
  {
    name: 'ServerSideRowStore',
    isRemote: true,
    create: async () => {
      const store = new ServerSideRowStore({
        keyField: 'id',
        blockSize: 50,
        debounceMs: 0,
        initialRowCount: SAMPLE_ROWS.length,
        datasource: {
          getRows: (params) => {
            params.success(SAMPLE_ROWS.map((r) => ({ ...r })), SAMPLE_ROWS.length);
          },
        },
      });
      await store.ensureRange(0, 2);
      await new Promise((r) => setTimeout(r, 20));
      return store;
    },
  },
];

describe('IDataStore Liskov Substitution Contract', () => {
  for (const factory of factories) {
    describe(factory.name, () => {
      it('implements isRemote() and getKeyField() consistently', async () => {
        const store = await factory.create();
        expect(store.isRemote()).toBe(factory.isRemote);
        expect(store.getKeyField?.()).toBe('id');
      });

      it('exposes row count and getViewRow for loaded indices', async () => {
        const store = await factory.create();
        expect(store.getRowCount()).toBe(3);
        const firstRow = store.getViewRow(0);
        expect(firstRow).toBeDefined();
        expect(firstRow?.type).toBe('data');
        expect((firstRow as any)?.data?.id).toBe(1);
      });

      it('supports event registration (on/off) without throwing', async () => {
        const store = await factory.create();
        const listener = vi.fn();
        expect(() => store.on('loaded', listener)).not.toThrow();
        expect(() => store.off('loaded', listener)).not.toThrow();
      });

      it('supports setSorting, setFilter, setSearch, and setCell promises', async () => {
        const store = await factory.create();
        await expect(store.setSorting([{ selector: 'score', desc: true }])).resolves.toBeUndefined();
        await expect(store.setFilter(null)).resolves.toBeUndefined();
        await expect(store.setSearch('')).resolves.toBeUndefined();
        await expect(store.setCell(1, 'score', 95)).resolves.toBeUndefined();
      });
    });
  }
});
