import type { SupabaseClient } from '@supabase/supabase-js';
import { vi, type Mock } from 'vitest';

type QueryResult = { data: unknown; error: unknown };

const builderMethods = [
  'select',
  'insert',
  'update',
  'upsert',
  'delete',
  'eq',
  'neq',
  'in',
  'is',
  'gt',
  'gte',
  'lt',
  'lte',
  'order',
  'limit',
  'range',
  'single',
  'maybeSingle',
] as const;

export type MockQuery = Record<(typeof builderMethods)[number], Mock> & PromiseLike<QueryResult>;

/**
 * Nachbau des Supabase-Query-Builders für Unit-Tests. Jede Methode (select, eq, update …)
 * gibt den Builder zurück, await liefert `result`. Aufrufe lassen sich mit
 * `expect(query.eq).toHaveBeenCalledWith('id', '…')` prüfen.
 */
export function mockQuery(result: QueryResult): MockQuery {
  const query: Partial<MockQuery> = {
    then: (resolve, reject) => Promise.resolve(result).then(resolve, reject),
  };
  for (const method of builderMethods) query[method] = vi.fn(() => query);
  return query as MockQuery;
}

export type MockSupabase = SupabaseClient & {
  from: Mock<(table: string) => MockQuery>;
  auth: { getUser: Mock };
};

/** Supabase-Client, dessen from(table) die gemockte Query für diese Tabelle liefert. */
export function mockSupabase(tables: Record<string, MockQuery> = {}): MockSupabase {
  const from = vi.fn((table: string) => {
    const query = tables[table];
    if (!query) throw new Error(`Keine gemockte Query für Tabelle ${table}`);
    return query;
  });
  return { from, auth: { getUser: vi.fn() } } as unknown as MockSupabase;
}
