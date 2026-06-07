'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { colors } from '@/lib/theme';

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

export default function DataTable<T extends { id?: string }>({
  columns,
  data,
  loading,
  emptyMessage = 'No data found.',
  onRowClick,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-lg" style={{ background: colors.ink.raised }} />
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-16 font-body text-text-secondary">{emptyMessage}</div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border" style={{ borderColor: colors.ink.border }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: colors.ink.raised, borderBottom: `1px solid ${colors.ink.border}` }}>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={`px-4 py-3 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted ${col.className ?? ''}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row.id ?? i}
              onClick={() => onRowClick?.(row)}
              className={`border-b transition-colors last:border-0 ${onRowClick ? 'cursor-pointer hover:bg-ink-raised' : ''}`}
              style={{ borderColor: colors.ink.border }}
            >
              {columns.map((col) => (
                <td key={String(col.key)} className={`px-4 py-3 font-body text-sm text-text-secondary ${col.className ?? ''}`}>
                  {col.render
                    ? col.render(row)
                    : String((row as Record<string, unknown>)[String(col.key)] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
