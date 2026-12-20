import { useState } from "react";
import EmptyState from "../EmptyState/EmptyState";
import Pagination from "../Pagination/Pagination";
import styles from "./DataTable.module.css";

// columns: [{ header, key | render(row), width, align: 'right' | 'center' }]
// pageSize: show pagination under the table when there are more rows than this
// resetKey: change it (for example a search word) to jump back to page 1
// empty: { icon, title, text, action } shown instead of the table when there are no rows
export default function DataTable({
  columns,
  rows,
  pageSize,
  resetKey,
  empty,
  caption,
}) {
  const [pageState, setPageState] = useState({ page: 1, key: resetKey });
  // going back to page 1 when the filter changes, without an effect
  const page = pageState.key === resetKey ? pageState.page : 1;

  const cols = columns.filter(Boolean);
  const cell = (column, row) =>
    column.render ? column.render(row) : row[column.key];

  if (rows.length === 0 && empty) {
    return <EmptyState compact {...empty} />;
  }

  const pages = pageSize ? Math.max(1, Math.ceil(rows.length / pageSize)) : 1;
  const current = Math.min(page, pages);
  const visible = pageSize
    ? rows.slice((current - 1) * pageSize, current * pageSize)
    : rows;

  return (
    <div className={styles.block}>
      <div className={styles.wrap}>
        <table className={styles.table}>
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr>
              {cols.map((column) => (
                <th
                  key={column.header}
                  scope="col"
                  style={{ width: column.width }}
                  className={column.align ? styles[column.align] : undefined}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row, rowIndex) => (
              <tr
                key={row.id}
                className={styles.row}
                style={{ "--i": Math.min(rowIndex, 10) }}
              >
                {cols.map((column, index) => {
                  const className = column.align
                    ? styles[column.align]
                    : undefined;
                  return index === 0 ? (
                    <th key={column.header} scope="row" className={className}>
                      {cell(column, row)}
                    </th>
                  ) : (
                    <td key={column.header} className={className}>
                      {cell(column, row)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pageSize && (
        <Pagination
          page={current}
          pages={pages}
          onChange={(next) => setPageState({ page: next, key: resetKey })}
        />
      )}
    </div>
  );
}
