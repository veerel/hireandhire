import mysql from 'mysql2/promise';
import type { RowDataPacket } from 'mysql2';

// Lazy-initialised pool — never created at module evaluation time so Vercel
// build-time imports don't crash when DATABASE_URL isn't set yet.
let _pool: mysql.Pool | null = null;

function getPool(): mysql.Pool {
  if (!_pool) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set.');
    }
    _pool = mysql.createPool(process.env.DATABASE_URL);
  }
  return _pool;
}

export const query = async <T = unknown>(
  sql: string,
  params?: unknown[]
): Promise<T[]> => {
  const [rows] = await getPool().query<(T & RowDataPacket)[]>(sql, params);
  return rows as T[];
};

export const queryOne = async <T = unknown>(
  sql: string,
  params?: unknown[]
): Promise<T | null> => {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
};
