import { Pool } from '@neondatabase/serverless';

let _pool: Pool | null = null;

function getPool(): Pool {
  if (!_pool) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set.');
    }
    _pool = new Pool({ connectionString: process.env.DATABASE_URL });
  }
  return _pool;
}

// Converts MySQL-style ? placeholders to PostgreSQL $1, $2, $3...
function toPostgres(sql: string): string {
  let i = 0;
  return sql.replace(/\?/g, () => `$${++i}`);
}

export const query = async <T = unknown>(
  sql: string,
  params?: unknown[]
): Promise<T[]> => {
  const result = await getPool().query(toPostgres(sql), params);
  return result.rows as T[];
};

export const queryOne = async <T = unknown>(
  sql: string,
  params?: unknown[]
): Promise<T | null> => {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
};
