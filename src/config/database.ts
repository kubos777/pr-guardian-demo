/**
 * Mock database client used across the demo app.
 */

export interface DbClient {
  query<T>(sql: string, params?: unknown[]): Promise<T[]>;
  findById<T>(table: string, id: string): Promise<T | null>;
}

export const db: DbClient = {
  async query<T>(_sql: string, _params?: unknown[]): Promise<T[]> {
    return [] as T[];
  },
  async findById<T>(_table: string, _id: string): Promise<T | null> {
    return null;
  },
};
