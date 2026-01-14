// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchAllAttendance } from "@/lib/features/attendanceSlice";
// import Navbar from "@/components/Navbar";

// export default function HRAttendancePage() {
//   const dispatch = useDispatch();
//   const { records } = useSelector((state) => state.attendance);
//   const [filters, setFilters] = useState({
//     from: "",
//     to: "",
//   });

//   useEffect(() => {
//     dispatch(fetchAllAttendance(filters));
//   }, [dispatch]);

//   const handleFilter = () => {
//     dispatch(fetchAllAttendance(filters));
//   };

//   const formatTime = (date) => {
//     if (!date) return "N/A";
//     return new Date(date).toLocaleTimeString();
//   };

//   return (
//     <div>
//       <Navbar />
//       <div style={{ padding: "2rem" }}>
//         <h1>Attendance Records</h1>

//         <div
//           style={{
//             marginTop: "2rem",
//             display: "flex",
//             gap: "1rem",
//             alignItems: "flex-end",
//           }}
//         >
//           <div>
//             <label style={{ display: "block", marginBottom: "0.5rem" }}>
//               From Date
//             </label>
//             <input
//               type="date"
//               value={filters.from}
//               onChange={(e) => setFilters({ ...filters, from: e.target.value })}
//               style={{
//                 padding: "0.75rem",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//               }}
//             />
//           </div>
//           <div>
//             <label style={{ display: "block", marginBottom: "0.5rem" }}>
//               To Date
//             </label>
//             <input
//               type="date"
//               value={filters.to}
//               onChange={(e) => setFilters({ ...filters, to: e.target.value })}
//               style={{
//                 padding: "0.75rem",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//               }}
//             />
//           </div>
//           <button
//             onClick={handleFilter}
//             style={{
//               padding: "0.75rem 1.5rem",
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

//         <div
//           style={{
//             marginTop: "2rem",
//             background: "white",
//             borderRadius: "8px",
//             boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
//             overflow: "hidden",
//           }}
//         >
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead style={{ background: "#f8f9fa" }}>
//               <tr>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Employee
//                 </th>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Date
//                 </th>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Check In
//                 </th>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Check Out
//                 </th>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Status
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {records.map((record) => (
//                 <tr key={record._id}>
//                   <td
//                     style={{
//                       padding: "1rem",
//                       borderBottom: "1px solid #dee2e6",
//                     }}
//                   >
//                     {record.employee?.full_name || "N/A"}
//                   </td>
//                   <td
//                     style={{
//                       padding: "1rem",
//                       borderBottom: "1px solid #dee2e6",
//                     }}
//                   >
//                     {new Date(record.date).toLocaleDateString()}
//                   </td>
//                   <td
//                     style={{
//                       padding: "1rem",
//                       borderBottom: "1px solid #dee2e6",
//                     }}
//                   >
//                     {formatTime(record.checkIn)}
//                   </td>
//                   <td
//                     style={{
//                       padding: "1rem",
//                       borderBottom: "1px solid #dee2e6",
//                     }}
//                   >
//                     {formatTime(record.checkOut)}
//                   </td>
//                   <td
//                     style={{
//                       padding: "1rem",
//                       borderBottom: "1px solid #dee2e6",
//                     }}
//                   >
//                     <span
//                       style={{
//                         padding: "0.25rem 0.5rem",
//                         background: "#d4edda",
//                         color: "#155724",
//                         borderRadius: "4px",
//                         fontSize: "12px",
//                       }}
//                     >
//                       {record.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllAttendance } from "@/lib/features/attendanceSlice";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function HRAttendancePage() {
  const dispatch = useDispatch();
  const { records, loading } = useSelector((state) => state.attendance);
  const [filters, setFilters] = useState({ from: "", to: "" });

  useEffect(() => {
    dispatch(fetchAllAttendance());
  }, [dispatch]);

  const handleFilter = () => {
    const params = {};
    if (filters.from) params.from = filters.from;
    if (filters.to) params.to = filters.to;
    dispatch(fetchAllAttendance(params));
  };

  const formatTime = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <ProtectedRoute allowedRoles={["hr"]}>
      <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
        <Navbar />
        <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
          <h1
            style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "2rem" }}
          >
            Attendance Records
          </h1>

          <div
            style={{
              background: "white",
              padding: "1.5rem",
              borderRadius: "12px",
              marginBottom: "1.5rem",
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              alignItems: "flex-end",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontSize: "14px",
                  color: "#666",
                }}
              >
                From
              </label>
              <input
                type="date"
                value={filters.from}
                onChange={(e) =>
                  setFilters({ ...filters, from: e.target.value })
                }
                style={{
                  padding: "0.625rem",
                  border: "2px solid #e0e0e0",
                  borderRadius: "6px",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontSize: "14px",
                  color: "#666",
                }}
              >
                To
              </label>
              <input
                type="date"
                value={filters.to}
                onChange={(e) => setFilters({ ...filters, to: e.target.value })}
                style={{
                  padding: "0.625rem",
                  border: "2px solid #e0e0e0",
                  borderRadius: "6px",
                }}
              />
            </div>
            <button
              onClick={handleFilter}
              style={{
                padding: "0.625rem 1.5rem",
                background: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Filter
            </button>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ background: "#f8f9fa" }}>
                <tr>
                  <th style={{ padding: "1rem", textAlign: "left" }}>
                    Employee
                  </th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Date</th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>
                    Check In
                  </th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>
                    Check Out
                  </th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      style={{ padding: "3rem", textAlign: "center" }}
                    >
                      Loading...
                    </td>
                  </tr>
                ) : records.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      style={{ padding: "3rem", textAlign: "center" }}
                    >
                      No records
                    </td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr
                      key={record._id}
                      style={{ borderBottom: "1px solid #eee" }}
                    >
                      <td style={{ padding: "1rem" }}>
                        {record.employee?.full_name || "Unknown"}
                      </td>
                      <td style={{ padding: "1rem" }}>
                        {new Date(record.date).toLocaleDateString()}
                      </td>
                      <td style={{ padding: "1rem", color: "#27ae60" }}>
                        {formatTime(record.checkIn)}
                      </td>
                      <td style={{ padding: "1rem", color: "#e74c3c" }}>
                        {formatTime(record.checkOut)}
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <span
                          style={{
                            padding: "0.25rem 0.5rem",
                            background: "#e8f5e9",
                            color: "#2e7d32",
                            borderRadius: "12px",
                            fontSize: "12px",
                          }}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
