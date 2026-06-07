import mysql from 'mysql2/promise';
import type { RowDataPacket } from 'mysql2';

const pool = mysql.createPool(process.env.DATABASE_URL!);

export const query = async <T = unknown>(
  sql: string,
  params?: unknown[]
): Promise<T[]> => {
  const [rows] = await pool.query<(T & RowDataPacket)[]>(sql, params);
  return rows as T[];
};

export const queryOne = async <T = unknown>(
  sql: string,
  params?: unknown[]
): Promise<T | null> => {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
};
