import React from 'react';
import { EmptyState } from './StateViews';

export function DataTable({ columns, data, emptyTitle = 'No records found', emptyMessage }) {
  if (!data || data.length === 0) {
    return <EmptyState title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#1B3B2B]/14 bg-[#FBF8F2]">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#12281D]/8 border-b border-[#1B3B2B]/14">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#26231E] ${
                  col.className || ''
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1B3B2B]/10 text-sm">
          {data.map((row, idx) => (
            <tr
              key={row.id || idx}
              className="hover:bg-[#F6F1E7]/70 transition-colors"
            >
              {columns.map((col) => (
                <td key={col.key} className={`py-3.5 px-4 ${col.cellClassName || ''}`}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
