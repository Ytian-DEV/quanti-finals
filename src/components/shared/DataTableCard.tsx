import { DataTable } from '../../types';

interface DataTableCardProps {
  table: DataTable;
}

export function DataTableCard({ table }: DataTableCardProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414]">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50/90 dark:border-neutral-800 dark:bg-neutral-900/70">
            {table.headers.map((header, idx) => (
              <th
                key={idx}
                className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[11px] font-semibold text-neutral-600 dark:text-neutral-300"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
          {table.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="transition-colors hover:bg-neutral-50/60 dark:hover:bg-neutral-900/40"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-3.5 py-2 text-neutral-700 dark:text-neutral-300 ${
                    cIdx === 0 ? 'font-medium text-neutral-900 dark:text-neutral-100' : 'font-mono'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
