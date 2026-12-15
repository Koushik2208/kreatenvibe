import { cn } from "@/lib/utils";

export type Column<T> = {
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
};

export function DataTable<T>({
  columns,
  rows,
  getKey,
  empty = "Nothing here yet.",
}: {
  columns: Column<T>[];
  rows: T[];
  getKey: (row: T) => string;
  empty?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-card border border-line bg-white">
      <table className="w-full min-w-[620px] border-collapse">
        <thead>
          <tr className="text-left text-xs uppercase tracking-[0.06em] text-muted">
            {columns.map((c) => (
              <th key={c.header} className={cn("px-5 py-4 font-semibold", c.className)}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="border-t border-line px-5 py-12 text-center text-muted">
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getKey(row)} className="border-t border-line transition-colors hover:bg-surface">
                {columns.map((c) => (
                  <td key={c.header} className={cn("px-5 py-4", c.className)}>
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
