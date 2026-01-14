"use client";

export default function Table({
  columns,
  data,
  loading,
  emptyMessage = "No data available",
}) {
  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
        Loading...
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      style={{
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#f8f9fa" }}>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: "1rem",
                  textAlign: "left",
                  borderBottom: "2px solid #dee2e6",
                  color: "#333",
                  fontWeight: "600",
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row._id || index}>
              {columns.map((col) => (
                <td
                  key={col.key}
                  style={{
                    padding: "1rem",
                    borderBottom: "1px solid #dee2e6",
                    color: "#333",
                  }}
                >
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
