// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch } from "react-redux";
// import { leaveAPI } from "@/lib/api/leave";
// import { approveLeave, rejectLeave } from "@/lib/features/leaveSlice";
// import Navbar from "@/components/Navbar";

// export default function HRLeavesPage() {
//   const dispatch = useDispatch();
//   const [leaves, setLeaves] = useState([]);

//   useEffect(() => {
//     fetchAllLeaves();
//   }, []);

//   const fetchAllLeaves = async () => {
//     try {
//       // You'll need to create this endpoint or use fetchMyLeaves for now
//       const response = await leaveAPI.getMyLeaves();
//       setLeaves(response.data.leaves);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleApprove = async (id) => {
//     await dispatch(approveLeave(id));
//     fetchAllLeaves();
//   };

//   const handleReject = async (id) => {
//     await dispatch(rejectLeave(id));
//     fetchAllLeaves();
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Approved":
//         return { bg: "#d4edda", color: "#155724" };
//       case "Rejected":
//         return { bg: "#f8d7da", color: "#721c24" };
//       default:
//         return { bg: "#fff3cd", color: "#856404" };
//     }
//   };

//   return (
//     <div>
//       <Navbar />
//       <div style={{ padding: "2rem" }}>
//         <h1>Leave Requests</h1>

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
//                   From
//                 </th>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   To
//                 </th>
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Reason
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
//                 <th
//                   style={{
//                     padding: "1rem",
//                     textAlign: "left",
//                     borderBottom: "2px solid #dee2e6",
//                   }}
//                 >
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {leaves.map((leave) => {
//                 const statusStyle = getStatusColor(leave.status);
//                 return (
//                   <tr key={leave._id}>
//                     <td
//                       style={{
//                         padding: "1rem",
//                         borderBottom: "1px solid #dee2e6",
//                       }}
//                     >
//                       {leave.employee?.full_name || "N/A"}
//                     </td>
//                     <td
//                       style={{
//                         padding: "1rem",
//                         borderBottom: "1px solid #dee2e6",
//                       }}
//                     >
//                       {new Date(leave.from).toLocaleDateString()}
//                     </td>
//                     <td
//                       style={{
//                         padding: "1rem",
//                         borderBottom: "1px solid #dee2e6",
//                       }}
//                     >
//                       {new Date(leave.to).toLocaleDateString()}
//                     </td>
//                     <td
//                       style={{
//                         padding: "1rem",
//                         borderBottom: "1px solid #dee2e6",
//                       }}
//                     >
//                       {leave.reason}
//                     </td>
//                     <td
//                       style={{
//                         padding: "1rem",
//                         borderBottom: "1px solid #dee2e6",
//                       }}
//                     >
//                       <span
//                         style={{
//                           padding: "0.25rem 0.5rem",
//                           background: statusStyle.bg,
//                           color: statusStyle.color,
//                           borderRadius: "4px",
//                           fontSize: "12px",
//                         }}
//                       >
//                         {leave.status}
//                       </span>
//                     </td>
//                     <td
//                       style={{
//                         padding: "1rem",
//                         borderBottom: "1px solid #dee2e6",
//                       }}
//                     >
//                       {leave.status === "Pending" && (
//                         <div style={{ display: "flex", gap: "0.5rem" }}>
//                           <button
//                             onClick={() => handleApprove(leave._id)}
//                             style={{
//                               padding: "0.5rem 1rem",
//                               background: "#28a745",
//                               color: "white",
//                               border: "none",
//                               borderRadius: "4px",
//                               cursor: "pointer",
//                               fontSize: "12px",
//                             }}
//                           >
//                             Approve
//                           </button>
//                           <button
//                             onClick={() => handleReject(leave._id)}
//                             style={{
//                               padding: "0.5rem 1rem",
//                               background: "#dc3545",
//                               color: "white",
//                               border: "none",
//                               borderRadius: "4px",
//                               cursor: "pointer",
//                               fontSize: "12px",
//                             }}
//                           >
//                             Reject
//                           </button>
//                         </div>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllLeaves,
  approveLeave,
  rejectLeave,
  clearSuccess,
  clearError,
} from "@/lib/features/leaveSlice";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import Alert from "@/components/Alert";

export default function HRLeavesPage() {
  const dispatch = useDispatch();
  const { leaves, loading, error, success } = useSelector(
    (state) => state.leave
  );

  useEffect(() => {
    dispatch(fetchAllLeaves());
  }, [dispatch]);

  const handleApprove = async (id) => {
    await dispatch(approveLeave(id));
  };

  const handleReject = async (id) => {
    await dispatch(rejectLeave(id));
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return { bg: "#e8f5e9", color: "#2e7d32" };
      case "Rejected":
        return { bg: "#ffebee", color: "#c62828" };
      default:
        return { bg: "#fff3e0", color: "#ef6c00" };
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <ProtectedRoute allowedRoles={["admin", "hr"]}>
      <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
        <Navbar />
        <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
          <h1
            style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "2rem" }}
          >
            Leave Requests
          </h1>

          {error && (
            <Alert
              type="error"
              message={error.message || "An error occurred"}
              onClose={() => dispatch(clearError())}
            />
          )}
          {success && (
            <Alert
              type="success"
              message={success}
              onClose={() => dispatch(clearSuccess())}
            />
          )}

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
                  <th
                    style={{
                      padding: "1rem",
                      textAlign: "left",
                      fontWeight: "600",
                    }}
                  >
                    Employee
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      textAlign: "left",
                      fontWeight: "600",
                    }}
                  >
                    Duration
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      textAlign: "left",
                      fontWeight: "600",
                    }}
                  >
                    Reason
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      textAlign: "left",
                      fontWeight: "600",
                    }}
                  >
                    Status
                  </th>
                  <th
                    style={{
                      padding: "1rem",
                      textAlign: "center",
                      fontWeight: "600",
                    }}
                  >
                    Actions
                  </th>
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
                ) : leaves.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        padding: "3rem",
                        textAlign: "center",
                        color: "#666",
                      }}
                    >
                      No leave requests found
                    </td>
                  </tr>
                ) : (
                  leaves.map((leave) => {
                    const statusStyle = getStatusStyle(leave.status);
                    return (
                      <tr
                        key={leave._id}
                        style={{ borderBottom: "1px solid #eee" }}
                      >
                        <td style={{ padding: "1rem" }}>
                          <div style={{ fontWeight: "500" }}>
                            {leave.employee?.full_name || "Unknown"}
                          </div>
                          <div style={{ fontSize: "12px", color: "#666" }}>
                            {leave.employee?.email}
                          </div>
                        </td>
                        <td style={{ padding: "1rem" }}>
                          <div>{formatDate(leave.from)}</div>
                          <div style={{ fontSize: "12px", color: "#666" }}>
                            to {formatDate(leave.to)}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "1rem",
                            color: "#666",
                            maxWidth: "300px",
                          }}
                        >
                          {leave.reason}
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
                            {leave.status}
                          </span>
                        </td>
                        <td style={{ padding: "1rem", textAlign: "center" }}>
                          {leave.status === "Pending" && (
                            <div
                              style={{
                                display: "flex",
                                gap: "0.5rem",
                                justifyContent: "center",
                              }}
                            >
                              <button
                                onClick={() => handleApprove(leave._id)}
                                disabled={loading}
                                style={{
                                  padding: "0.5rem 1rem",
                                  background: "#27ae60",
                                  color: "white",
                                  border: "none",
                                  borderRadius: "6px",
                                  cursor: "pointer",
                                  fontSize: "13px",
                                  fontWeight: "500",
                                }}
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleReject(leave._id)}
                                disabled={loading}
                                style={{
                                  padding: "0.5rem 1rem",
                                  background: "#e74c3c",
                                  color: "white",
                                  border: "none",
                                  borderRadius: "6px",
                                  cursor: "pointer",
                                  fontSize: "13px",
                                  fontWeight: "500",
                                }}
                              >
                                Reject
                              </button>
                            </div>
                          )}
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
    </ProtectedRoute>
  );
}
