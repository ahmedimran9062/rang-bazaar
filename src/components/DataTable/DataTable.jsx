import styles from "./DataTable.module.css";

export default function DataTable({ columns, rows }) {
  const cell = (column, row) =>
    column.render ? column.render(row) : row[column.key];

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.header}
                scope="col"
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column, index) =>
                index === 0 ? (
                  <th key={column.header} scope="row">
                    {cell(column, row)}
                  </th>
                ) : (
                  <td key={column.header}>{cell(column, row)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
