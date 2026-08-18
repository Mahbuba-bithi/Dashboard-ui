import React from 'react'

type Column = {
  header: string;
  accessor: string;
  className?: string;
};

type TableProps<T extends Record<string, any>> = {
  columns: Column[];
  rows?: T[];
  renderRow?: (row: T) => React.ReactNode;
};

const Table = <T extends Record<string, any>>({ columns, rows = [], renderRow }: TableProps<T>) => {
  return (
    <table className='w-full mt-4'>
      <thead>
        <tr className='text-left text-gray-500 text-sm'>
          {columns.map((col) => (
            <th key={col.accessor} className={col.className}>
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length > 0 ? (
          rows.map((row, index) =>
            renderRow ? (
              <React.Fragment key={row.id ?? index}>{renderRow(row)}</React.Fragment>
            ) : (
              <tr key={row.id ?? index} className='border-b border-gray-200'>
                {columns.map((col) => {
                  const value = row[col.accessor as keyof T];
                  const cellValue = Array.isArray(value) ? value.join(', ') : value ?? '';

                  return (
                    <td key={`${String(row.id ?? index)}-${col.accessor}`} className={col.className}>
                      {cellValue}
                    </td>
                  );
                })}
              </tr>
            )
          )
        ) : (
          <tr>
            <td colSpan={columns.length} className='py-6 text-center text-gray-500'>No data available</td>
          </tr>
        )}
      </tbody>
    </table>
  )
}

export default Table
