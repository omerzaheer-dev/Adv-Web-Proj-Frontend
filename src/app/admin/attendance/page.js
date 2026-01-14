// // "use client";

// // import { useEffect, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { fetchAllAttendance } from "@/lib/features/attendanceSlice";
// // import Navbar from "@/components/Navbar";
// // import ProtectedRoute from "@/components/ProtectedRoute";

// // export default function AdminAttendancePage() {
// //   const dispatch = useDispatch();
// //   const { records, loading } = useSelector((state) => state.attendance);
// //   const [filters, setFilters] = useState({
// //     from: "",
// //     to: "",
// //     employee: "",
// //   });

// //   useEffect(() => {
// //     dispatch(fetchAllAttendance());
// //   }, [dispatch]);

// //   const handleFilter = () => {
// //     const params = {};
// //     if (filters.from) params.from = filters.from;
// //     if (filters.to) params.to = filters.to;
// //     if (filters.employee) params.employee = filters.employee;
// //     dispatch(fetchAllAttendance(params));
// //   };

// //   const formatTime = (date) => {
// //     if (!date) return "—";
// //     return new Date(date).toLocaleTimeString("en-US", {
// //       hour: "2-digit",
// //       minute: "2-digit",
// //     });
// //   };

// //   const formatDate = (date) => {
// //     return new Date(date).toLocaleDateString("en-US", {
// //       weekday: "short",
// //       year: "numeric",
// //       month: "short",
// //       day: "numeric",
// //     });
// //   };

// //   return (
// //     <ProtectedRoute allowedRoles={["admin", "hr"]}>
// //       <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
// //         <Navbar />
// //         <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
// //           <h1
// //             style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "2rem" }}
// //           >
// //             Attendance Records
// //           </h1>

// //           {/* Filters */}
// //           <div
// //             style={{
// //               background: "white",
// //               padding: "1.5rem",
// //               borderRadius: "12px",
// //               boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
// //               marginBottom: "1.5rem",
// //               display: "flex",
// //               gap: "1rem",
// //               flexWrap: "wrap",
// //               alignItems: "flex-end",
// //             }}
// //           >
// //             <div>
// //               <label
// //                 style={{
// //                   display: "block",
// //                   marginBottom: "0.5rem",
// //                   fontSize: "14px",
// //                   color: "#666",
// //                 }}
// //               >
// //                 From Date
// //               </label>
// //               <input
// //                 type="date"
// //                 value={filters.from}
// //                 onChange={(e) =>
// //                   setFilters({ ...filters, from: e.target.value })
// //                 }
// //                 style={{
// //                   padding: "0.625rem",
// //                   border: "2px solid #e0e0e0",
// //                   borderRadius: "6px",
// //                 }}
// //               />
// //             </div>
// //             <div>
// //               <label
// //                 style={{
// //                   display: "block",
// //                   marginBottom: "0.5rem",
// //                   fontSize: "14px",
// //                   color: "#666",
// //                 }}
// //               >
// //                 To Date
// //               </label>
// //               <input
// //                 type="date"
// //                 value={filters.to}
// //                 onChange={(e) => setFilters({ ...filters, to: e.target.value })}
// //                 style={{
// //                   padding: "0.625rem",
// //                   border: "2px solid #e0e0e0",
// //                   borderRadius: "6px",
// //                 }}
// //               />
// //             </div>
// //             <button
// //               onClick={handleFilter}
// //               style={{
// //                 padding: "0.625rem 1.5rem",
// //                 background: "#667eea",
// //                 color: "white",
// //                 border: "none",
// //                 borderRadius: "6px",
// //                 cursor: "pointer",
// //                 fontWeight: "500",
// //               }}
// //             >
// //               Apply Filters
// //             </button>
// //           </div>

// //           {/* Table */}
// //           <div
// //             style={{
// //               background: "white",
// //               borderRadius: "12px",
// //               boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
// //               overflow: "hidden",
// //             }}
// //           >
// //             <table style={{ width: "100%", borderCollapse: "collapse" }}>
// //               <thead style={{ background: "#f8f9fa" }}>
// //                 <tr>
// //                   <th
// //                     style={{
// //                       padding: "1rem",
// //                       textAlign: "left",
// //                       fontWeight: "600",
// //                     }}
// //                   >
// //                     Employee
// //                   </th>
// //                   <th
// //                     style={{
// //                       padding: "1rem",
// //                       textAlign: "left",
// //                       fontWeight: "600",
// //                     }}
// //                   >
// //                     Date
// //                   </th>
// //                   <th
// //                     style={{
// //                       padding: "1rem",
// //                       textAlign: "left",
// //                       fontWeight: "600",
// //                     }}
// //                   >
// //                     Check In
// //                   </th>
// //                   <th
// //                     style={{
// //                       padding: "1rem",
// //                       textAlign: "left",
// //                       fontWeight: "600",
// //                     }}
// //                   >
// //                     Check Out
// //                   </th>
// //                   <th
// //                     style={{
// //                       padding: "1rem",
// //                       textAlign: "left",
// //                       fontWeight: "600",
// //                     }}
// //                   >
// //                     Status
// //                   </th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {loading ? (
// //                   <tr>
// //                     <td
// //                       colSpan="5"
// //                       style={{ padding: "3rem", textAlign: "center" }}
// //                     >
// //                       Loading...
// //                     </td>
// //                   </tr>
// //                 ) : records.length === 0 ? (
// //                   <tr>
// //                     <td
// //                       colSpan="5"
// //                       style={{
// //                         padding: "3rem",
// //                         textAlign: "center",
// //                         color: "#666",
// //                       }}
// //                     >
// //                       No attendance records found
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   records.map((record) => (
// //                     <tr
// //                       key={record._id}
// //                       style={{ borderBottom: "1px solid #eee" }}
// //                     >
// //                       <td style={{ padding: "1rem" }}>
// //                         <div style={{ fontWeight: "500" }}>
// //                           {record.employee?.full_name || "Unknown"}
// //                         </div>
// //                         <div style={{ fontSize: "12px", color: "#666" }}>
// //                           {record.employee?.email}
// //                         </div>
// //                       </td>
// //                       <td style={{ padding: "1rem", color: "#666" }}>
// //                         {formatDate(record.date)}
// //                       </td>
// //                       <td
// //                         style={{
// //                           padding: "1rem",
// //                           color: "#27ae60",
// //                           fontWeight: "500",
// //                         }}
// //                       >
// //                         {formatTime(record.checkIn)}
// //                       </td>
// //                       <td
// //                         style={{
// //                           padding: "1rem",
// //                           color: "#e74c3c",
// //                           fontWeight: "500",
// //                         }}
// //                       >
// //                         {formatTime(record.checkOut)}
// //                       </td>
// //                       <td style={{ padding: "1rem" }}>
// //                         <span
// //                           style={{
// //                             padding: "0.35rem 0.75rem",
// //                             background: "#e8f5e9",
// //                             color: "#2e7d32",
// //                             borderRadius: "20px",
// //                             fontSize: "12px",
// //                             fontWeight: "600",
// //                           }}
// //                         >
// //                           {record.status}
// //                         </span>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ProtectedRoute>
// //   );
// // }

// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchAllAttendance } from "@/lib/features/attendanceSlice";
// import Navbar from "@/components/Navbar";
// import Table from "@/components/Table";
// import StatusBadge from "@/components/StatusBadge";

// export default function AdminAttendancePage() {
//   const dispatch = useDispatch();
//   const { records, loading } = useSelector((state) => state.attendance);
//   const [filters, setFilters] = useState({
//     from: "",
//     to: "",
//   });

//   useEffect(() => {
//     dispatch(fetchAllAttendance());
//   }, [dispatch]);

//   const handleFilter = () => {
//     dispatch(fetchAllAttendance(filters));
//   };

//   const formatTime = (date) => {
//     if (!date) return "N/A";
//     return new Date(date).toLocaleTimeString();
//   };

//   const columns = [
//     {
//       key: "employee",
//       label: "Employee",
//       render: (row) => row.employee?.full_name || "N/A",
//     },
//     {
//       key: "email",
//       label: "Email",
//       render: (row) => row.employee?.email || "N/A",
//     },
//     {
//       key: "date",
//       label: "Date",
//       render: (row) => new Date(row.date).toLocaleDateString(),
//     },
//     {
//       key: "checkIn",
//       label: "Check In",
//       render: (row) => formatTime(row.checkIn),
//     },
//     {
//       key: "checkOut",
//       label: "Check Out",
//       render: (row) => formatTime(row.checkOut),
//     },
//     {
//       key: "status",
//       label: "Status",
//       render: (row) => <StatusBadge status={row.status} />,
//     },
//   ];

//   return (
//     <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
//       <Navbar />
//       <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
//         <h1 style={{ color: "#333", marginBottom: "2rem" }}>
//           Attendance Records
//         </h1>

//         <div
//           style={{
//             background: "white",
//             padding: "1rem",
//             borderRadius: "8px",
//             marginBottom: "1rem",
//             display: "flex",
//             gap: "1rem",
//             flexWrap: "wrap",
//             alignItems: "flex-end",
//           }}
//         >
//           <div>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 color: "#666",
//               }}
//             >
//               From Date
//             </label>
//             <input
//               type="date"
//               value={filters.from}
//               onChange={(e) => setFilters({ ...filters, from: e.target.value })}
//               style={{
//                 padding: "0.5rem",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//               }}
//             />
//           </div>
//           <div>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 color: "#666",
//               }}
//             >
//               To Date
//             </label>
//             <input
//               type="date"
//               value={filters.to}
//               onChange={(e) => setFilters({ ...filters, to: e.target.value })}
//               style={{
//                 padding: "0.5rem",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//               }}
//             />
//           </div>
//           <button
//             onClick={handleFilter}
//             style={{
//               padding: "0.5rem 1rem",
//               background: "#007bff",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer",
//             }}
//           >
//             Filter
//           </button>
//         </div>

//         <Table
//           columns={columns}
//           data={records}
//           loading={loading}
//           emptyMessage="No attendance records found"
//         />
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllAttendance, clearError } from "@/lib/features/attendanceSlice";
import Navbar from "@/components/Navbar";
import Alert from "@/components/Alert";

export default function AdminAttendancePage() {
  const dispatch = useDispatch();
  const { records, loading, error } = useSelector((state) => state.attendance);
  const { isAuthenticated, initialized } = useSelector((state) => state.auth);

  const [filters, setFilters] = useState({
    from: "",
    to: "",
  });

  useEffect(() => {
    if (initialized && isAuthenticated) {
      dispatch(fetchAllAttendance());
    }
  }, [dispatch, initialized, isAuthenticated]);

  const handleFilter = () => {
    dispatch(fetchAllAttendance(filters));
  };

  const handleClearFilter = () => {
    setFilters({ from: "", to: "" });
    dispatch(fetchAllAttendance());
  };

  const formatTime = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const calculateDuration = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return "—";
    const diff = new Date(checkOut) - new Date(checkIn);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Present":
        return { bg: "#e8f5e9", color: "#2e7d32" };
      case "Absent":
        return { bg: "#ffebee", color: "#c62828" };
      case "Leave":
        return { bg: "#fff3e0", color: "#ef6c00" };
      default:
        return { bg: "#e0e0e0", color: "#666" };
    }
  };

  // Loading state
  if (!initialized || !isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p>Loading...</p>
      </div>
    );
  }

  // Stats
  const presentCount = (records || []).filter(
    (r) => r.status === "Present"
  ).length;
  const absentCount = (records || []).filter(
    (r) => r.status === "Absent"
  ).length;
  const leaveCount = (records || []).filter((r) => r.status === "Leave").length;

  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "28px",
              color: "#1a1a2e",
              marginBottom: "0.5rem",
            }}
          >
            📊 Attendance Records
          </h1>
          <p style={{ color: "#666" }}>View and track employee attendance</p>
        </div>

        {/* Alerts */}
        {error && (
          <Alert
            type="error"
            message={error.message || "An error occurred"}
            onClose={() => dispatch(clearError())}
          />
        )}

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <StatCard
            title="Present"
            value={presentCount}
            color="#2e7d32"
            icon="✅"
          />
          <StatCard
            title="Absent"
            value={absentCount}
            color="#c62828"
            icon="❌"
          />
          <StatCard
            title="On Leave"
            value={leaveCount}
            color="#ef6c00"
            icon="📅"
          />
          <StatCard
            title="Total Records"
            value={records?.length || 0}
            color="#667eea"
            icon="📊"
          />
        </div>

        {/* Filters */}
        <div
          style={{
            background: "white",
            padding: "1rem",
            borderRadius: "12px",
            marginBottom: "1.5rem",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            alignItems: "flex-end",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#666",
                fontSize: "14px",
              }}
            >
              From Date
            </label>
            <input
              type="date"
              value={filters.from}
              onChange={(e) => setFilters({ ...filters, from: e.target.value })}
              style={{
                padding: "0.5rem 1rem",
                border: "2px solid #e0e0e0",
                borderRadius: "6px",
                fontSize: "14px",
              }}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#666",
                fontSize: "14px",
              }}
            >
              To Date
            </label>
            <input
              type="date"
              value={filters.to}
              onChange={(e) => setFilters({ ...filters, to: e.target.value })}
              style={{
                padding: "0.5rem 1rem",
                border: "2px solid #e0e0e0",
                borderRadius: "6px",
                fontSize: "14px",
              }}
            />
          </div>
          <button
            onClick={handleFilter}
            style={{
              padding: "0.5rem 1.5rem",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            🔍 Filter
          </button>
          <button
            onClick={handleClearFilter}
            style={{
              padding: "0.5rem 1.5rem",
              background: "#f0f0f0",
              color: "#333",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Clear
          </button>
        </div>

        {/* Table */}
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#f8f9fa" }}>
              <tr>
                <th style={tableHeaderStyle}>Employee</th>
                <th style={tableHeaderStyle}>Date</th>
                <th style={tableHeaderStyle}>Check In</th>
                <th style={tableHeaderStyle}>Check Out</th>
                <th style={tableHeaderStyle}>Duration</th>
                <th style={tableHeaderStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    style={{
                      padding: "3rem",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    Loading attendance records...
                  </td>
                </tr>
              ) : (records || []).length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    style={{
                      padding: "3rem",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    No attendance records found
                  </td>
                </tr>
              ) : (
                (records || []).map((record) => {
                  const statusStyle = getStatusStyle(record.status);
                  const isToday =
                    new Date(record.date).toDateString() ===
                    new Date().toDateString();

                  return (
                    <tr
                      key={record._id}
                      style={{
                        borderBottom: "1px solid #eee",
                        background: isToday ? "#f8f9ff" : "white",
                      }}
                    >
                      <td style={{ padding: "1rem" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                          }}
                        >
                          <div
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "50%",
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "white",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}
                          >
                            {record.employee?.full_name
                              ?.charAt(0)
                              .toUpperCase() || "?"}
                          </div>
                          <div>
                            <div
                              style={{ fontWeight: "500", color: "#1a1a2e" }}
                            >
                              {record.employee?.full_name || "Unknown"}
                            </div>
                            <div style={{ fontSize: "11px", color: "#999" }}>
                              {record.employee?.email || ""}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <div style={{ fontWeight: "500" }}>
                          {formatDate(record.date)}
                        </div>
                        {isToday && (
                          <span
                            style={{
                              fontSize: "10px",
                              background: "#667eea",
                              color: "white",
                              padding: "2px 6px",
                              borderRadius: "10px",
                            }}
                          >
                            Today
                          </span>
                        )}
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          color: "#2e7d32",
                          fontWeight: "500",
                        }}
                      >
                        {formatTime(record.checkIn)}
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          color: "#c62828",
                          fontWeight: "500",
                        }}
                      >
                        {formatTime(record.checkOut)}
                      </td>
                      <td style={{ padding: "1rem", color: "#666" }}>
                        {calculateDuration(record.checkIn, record.checkOut)}
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <span
                          style={{
                            padding: "0.35rem 0.75rem",
                            background: statusStyle.bg,
                            color: statusStyle.color,
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ title, value, color, icon }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "12px",
        padding: "1.25rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        borderLeft: `4px solid ${color}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ fontSize: "18px" }}>{icon}</span>
        <span style={{ color: "#666", fontSize: "13px" }}>{title}</span>
      </div>
      <p
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color,
          margin: "0.5rem 0 0 0",
        }}
      >
        {value}
      </p>
    </div>
  );
}

const tableHeaderStyle = {
  padding: "1rem",
  textAlign: "left",
  fontWeight: "600",
  color: "#1a1a2e",
  borderBottom: "2px solid #e0e0e0",
};
