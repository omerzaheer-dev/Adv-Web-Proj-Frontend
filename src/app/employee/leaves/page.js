// // "use client";

// // import { useEffect, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { applyLeave, fetchMyLeaves } from "@/lib/features/leaveSlice";
// // import Navbar from "@/components/Navbar";

// // export default function LeavesPage() {
// //   const dispatch = useDispatch();
// //   const { leaves } = useSelector((state) => state.leave);
// //   const [showModal, setShowModal] = useState(false);
// //   const [formData, setFormData] = useState({
// //     from: "",
// //     to: "",
// //     reason: "",
// //   });

// //   useEffect(() => {
// //     dispatch(fetchMyLeaves());
// //   }, [dispatch]);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     await dispatch(applyLeave(formData));
// //     setShowModal(false);
// //     setFormData({ from: "", to: "", reason: "" });
// //   };

// //   const getStatusColor = (status) => {
// //     switch (status) {
// //       case "Approved":
// //         return { bg: "#d4edda", color: "#155724" };
// //       case "Rejected":
// //         return { bg: "#f8d7da", color: "#721c24" };
// //       default:
// //         return { bg: "#fff3cd", color: "#856404" };
// //     }
// //   };

// //   return (
// //     <div>
// //       <Navbar />
// //       <div style={{ padding: "2rem" }}>
// //         <div
// //           style={{
// //             display: "flex",
// //             justifyContent: "space-between",
// //             marginBottom: "2rem",
// //           }}
// //         >
// //           <h1>My Leaves</h1>
// //           <button
// //             onClick={() => setShowModal(true)}
// //             style={{
// //               padding: "0.75rem 1.5rem",
// //               background: "#007bff",
// //               color: "white",
// //               border: "none",
// //               borderRadius: "4px",
// //               cursor: "pointer",
// //             }}
// //           >
// //             Apply for Leave
// //           </button>
// //         </div>

// //         <div
// //           style={{
// //             background: "white",
// //             borderRadius: "8px",
// //             boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             overflow: "hidden",
// //           }}
// //         >
// //           <table style={{ width: "100%", borderCollapse: "collapse" }}>
// //             <thead style={{ background: "#f8f9fa" }}>
// //               <tr>
// //                 <th
// //                   style={{
// //                     padding: "1rem",
// //                     textAlign: "left",
// //                     borderBottom: "2px solid #dee2e6",
// //                   }}
// //                 >
// //                   From
// //                 </th>
// //                 <th
// //                   style={{
// //                     padding: "1rem",
// //                     textAlign: "left",
// //                     borderBottom: "2px solid #dee2e6",
// //                   }}
// //                 >
// //                   To
// //                 </th>
// //                 <th
// //                   style={{
// //                     padding: "1rem",
// //                     textAlign: "left",
// //                     borderBottom: "2px solid #dee2e6",
// //                   }}
// //                 >
// //                   Reason
// //                 </th>
// //                 <th
// //                   style={{
// //                     padding: "1rem",
// //                     textAlign: "left",
// //                     borderBottom: "2px solid #dee2e6",
// //                   }}
// //                 >
// //                   Status
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {leaves.map((leave) => {
// //                 const statusStyle = getStatusColor(leave.status);
// //                 return (
// //                   <tr key={leave._id}>
// //                     <td
// //                       style={{
// //                         padding: "1rem",
// //                         borderBottom: "1px solid #dee2e6",
// //                       }}
// //                     >
// //                       {new Date(leave.from).toLocaleDateString()}
// //                     </td>
// //                     <td
// //                       style={{
// //                         padding: "1rem",
// //                         borderBottom: "1px solid #dee2e6",
// //                       }}
// //                     >
// //                       {new Date(leave.to).toLocaleDateString()}
// //                     </td>
// //                     <td
// //                       style={{
// //                         padding: "1rem",
// //                         borderBottom: "1px solid #dee2e6",
// //                       }}
// //                     >
// //                       {leave.reason}
// //                     </td>
// //                     <td
// //                       style={{
// //                         padding: "1rem",
// //                         borderBottom: "1px solid #dee2e6",
// //                       }}
// //                     >
// //                       <span
// //                         style={{
// //                           padding: "0.25rem 0.5rem",
// //                           background: statusStyle.bg,
// //                           color: statusStyle.color,
// //                           borderRadius: "4px",
// //                           fontSize: "12px",
// //                         }}
// //                       >
// //                         {leave.status}
// //                       </span>
// //                     </td>
// //                   </tr>
// //                 );
// //               })}
// //             </tbody>
// //           </table>
// //         </div>

// //         {showModal && (
// //           <div
// //             style={{
// //               position: "fixed",
// //               inset: 0,
// //               background: "rgba(0,0,0,0.5)",
// //               display: "flex",
// //               alignItems: "center",
// //               justifyContent: "center",
// //               zIndex: 1000,
// //             }}
// //           >
// //             <div
// //               style={{
// //                 background: "white",
// //                 padding: "2rem",
// //                 borderRadius: "8px",
// //                 width: "100%",
// //                 maxWidth: "500px",
// //               }}
// //             >
// //               <h2 style={{ marginBottom: "1.5rem" }}>Apply for Leave</h2>
// //               <form onSubmit={handleSubmit}>
// //                 <div style={{ marginBottom: "1rem" }}>
// //                   <label>From:</label>
// //                   <input
// //                     type="date"
// //                     value={formData.from}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, from: e.target.value })
// //                     }
// //                     required
// //                     style={{
// //                       width: "100%",
// //                       padding: "0.5rem",
// //                       marginTop: "0.5rem",
// //                     }}
// //                   />
// //                 </div>
// //                 <div style={{ marginBottom: "1rem" }}>
// //                   <label>To:</label>
// //                   <input
// //                     type="date"
// //                     value={formData.to}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, to: e.target.value })
// //                     }
// //                     required
// //                     style={{
// //                       width: "100%",
// //                       padding: "0.5rem",
// //                       marginTop: "0.5rem",
// //                     }}
// //                   />
// //                 </div>
// //                 <div style={{ marginBottom: "1rem" }}>
// //                   <label>Reason:</label>
// //                   <textarea
// //                     value={formData.reason}
// //                     onChange={(e) =>
// //                       setFormData({ ...formData, reason: e.target.value })
// //                     }
// //                     required
// //                     style={{
// //                       width: "100%",
// //                       padding: "0.5rem",
// //                       marginTop: "0.5rem",
// //                     }}
// //                   />
// //                 </div>
// //                 <div style={{ display: "flex", justifyContent: "flex-end" }}>
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowModal(false)}
// //                     style={{
// //                       padding: "0.5rem 1rem",
// //                       marginRight: "1rem",
// //                       background: "#6c757d",
// //                       color: "white",
// //                       border: "none",
// //                       borderRadius: "4px",
// //                       cursor: "pointer",
// //                     }}
// //                   >
// //                     Cancel
// //                   </button>
// //                   <button
// //                     type="submit"
// //                     style={{
// //                       padding: "0.5rem 1rem",
// //                       background: "#28a745",
// //                       color: "white",
// //                       border: "none",
// //                       borderRadius: "4px",
// //                       cursor: "pointer",
// //                     }}
// //                   >
// //                     Submit
// //                   </button>
// //                 </div>
// //               </form>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
// // const handleCheckOut = async () => {
// //   await dispatch(checkOut());
// //   dispatch(fetchMyAttendance());
// // };
// // const formatTime = (date) => {
// //   if (!date) return "N/A";
// //   return new Date(date).toLocaleTimeString();
// // };

// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { applyLeave, fetchMyLeaves } from "@/lib/features/leaveSlice";
// import Navbar from "@/components/Navbar";
// import Modal from "@/components/Modal";
// import Table from "@/components/Table";
// import StatusBadge from "@/components/StatusBadge";

// export default function EmployeeLeavesPage() {
//   const dispatch = useDispatch();
//   const { leaves, loading, error } = useSelector((state) => state.leave);
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({
//     from: "",
//     to: "",
//     reason: "",
//   });

//   useEffect(() => {
//     dispatch(fetchMyLeaves());
//   }, [dispatch]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const result = await dispatch(applyLeave(formData));
//     if (!result.error) {
//       setShowModal(false);
//       setFormData({ from: "", to: "", reason: "" });
//     }
//   };

//   const columns = [
//     {
//       key: "from",
//       label: "From",
//       render: (row) => new Date(row.from).toLocaleDateString(),
//     },
//     {
//       key: "to",
//       label: "To",
//       render: (row) => new Date(row.to).toLocaleDateString(),
//     },
//     { key: "reason", label: "Reason" },
//     {
//       key: "status",
//       label: "Status",
//       render: (row) => <StatusBadge status={row.status} />,
//     },
//     {
//       key: "createdAt",
//       label: "Applied On",
//       render: (row) => new Date(row.createdAt).toLocaleDateString(),
//     },
//   ];

//   return (
//     <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
//       <Navbar />
//       <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "2rem",
//           }}
//         >
//           <h1 style={{ color: "#333" }}>My Leaves</h1>
//           <button
//             onClick={() => setShowModal(true)}
//             style={{
//               padding: "0.75rem 1.5rem",
//               background: "#007bff",
//               color: "white",
//               border: "none",
//               borderRadius: "8px",
//               cursor: "pointer",
//               fontWeight: "500",
//             }}
//           >
//             Apply for Leave
//           </button>
//         </div>

//         <Table
//           columns={columns}
//           data={leaves}
//           loading={loading}
//           emptyMessage="No leave applications found"
//         />

//         <Modal
//           isOpen={showModal}
//           onClose={() => setShowModal(false)}
//           title="Apply for Leave"
//         >
//           <form onSubmit={handleSubmit}>
//             {error && (
//               <div
//                 style={{
//                   padding: "0.75rem",
//                   background: "#fee2e2",
//                   color: "#dc2626",
//                   borderRadius: "8px",
//                   marginBottom: "1rem",
//                 }}
//               >
//                 {error.message || "Failed to apply for leave"}
//               </div>
//             )}
//             <div style={{ marginBottom: "1rem" }}>
//               <label
//                 style={{
//                   display: "block",
//                   marginBottom: "0.5rem",
//                   color: "#333",
//                 }}
//               >
//                 From Date
//               </label>
//               <input
//                 type="date"
//                 value={formData.from}
//                 onChange={(e) =>
//                   setFormData({ ...formData, from: e.target.value })
//                 }
//                 required
//                 min={new Date().toISOString().split("T")[0]}
//                 style={{
//                   width: "100%",
//                   padding: "0.75rem",
//                   border: "1px solid #ddd",
//                   borderRadius: "8px",
//                 }}
//               />
//             </div>
//             <div style={{ marginBottom: "1rem" }}>
//               <label
//                 style={{
//                   display: "block",
//                   marginBottom: "0.5rem",
//                   color: "#333",
//                 }}
//               >
//                 To Date
//               </label>
//               <input
//                 type="date"
//                 value={formData.to}
//                 onChange={(e) =>
//                   setFormData({ ...formData, to: e.target.value })
//                 }
//                 required
//                 min={formData.from || new Date().toISOString().split("T")[0]}
//                 style={{
//                   width: "100%",
//                   padding: "0.75rem",
//                   border: "1px solid #ddd",
//                   borderRadius: "8px",
//                 }}
//               />
//             </div>
//             <div style={{ marginBottom: "1.5rem" }}>
//               <label
//                 style={{
//                   display: "block",
//                   marginBottom: "0.5rem",
//                   color: "#333",
//                 }}
//               >
//                 Reason
//               </label>
//               <textarea
//                 value={formData.reason}
//                 onChange={(e) =>
//                   setFormData({ ...formData, reason: e.target.value })
//                 }
//                 required
//                 rows={4}
//                 style={{
//                   width: "100%",
//                   padding: "0.75rem",
//                   border: "1px solid #ddd",
//                   borderRadius: "8px",
//                   resize: "vertical",
//                 }}
//               />
//             </div>
//             <div
//               style={{
//                 display: "flex",
//                 gap: "1rem",
//                 justifyContent: "flex-end",
//               }}
//             >
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 style={{
//                   padding: "0.75rem 1.5rem",
//                   background: "#6c757d",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "8px",
//                   cursor: "pointer",
//                 }}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 style={{
//                   padding: "0.75rem 1.5rem",
//                   background: "#28a745",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "8px",
//                   cursor: "pointer",
//                 }}
//               >
//                 Submit
//               </button>
//             </div>
//           </form>
//         </Modal>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyLeave, fetchMyLeaves } from "@/lib/features/leaveSlice";
import Navbar from "@/components/Navbar";
import Modal from "@/components/Modal";
import Table from "@/components/Table";
import StatusBadge from "@/components/StatusBadge";

export default function EmployeeLeavesPage() {
  const dispatch = useDispatch();
  const { leaves, loading, error } = useSelector((state) => state.leave);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    reason: "",
  });

  useEffect(() => {
    dispatch(fetchMyLeaves());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(applyLeave(formData));
    if (!result.error) {
      setShowModal(false);
      setFormData({ from: "", to: "", reason: "" });
    }
  };

  const columns = [
    {
      key: "from",
      label: "From",
      render: (row) => new Date(row.from).toLocaleDateString(),
    },
    {
      key: "to",
      label: "To",
      render: (row) => new Date(row.to).toLocaleDateString(),
    },
    { key: "reason", label: "Reason" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "createdAt",
      label: "Applied On",
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <h1 style={{ color: "#333" }}>My Leaves</h1>
          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "0.75rem 1.5rem",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Apply for Leave
          </button>
        </div>

        <Table
          columns={columns}
          data={leaves}
          loading={loading}
          emptyMessage="No leave applications found"
        />

        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Apply for Leave"
        >
          <form onSubmit={handleSubmit}>
            {error && (
              <div
                style={{
                  padding: "0.75rem",
                  background: "#fee2e2",
                  color: "#dc2626",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                }}
              >
                {error.message || "Failed to apply for leave"}
              </div>
            )}
            <div style={{ marginBottom: "1rem" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  color: "#333",
                }}
              >
                From Date
              </label>
              <input
                type="date"
                value={formData.from}
                onChange={(e) =>
                  setFormData({ ...formData, from: e.target.value })
                }
                required
                min={new Date().toISOString().split("T")[0]}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                }}
              />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  color: "#333",
                }}
              >
                To Date
              </label>
              <input
                type="date"
                value={formData.to}
                onChange={(e) =>
                  setFormData({ ...formData, to: e.target.value })
                }
                required
                min={formData.from || new Date().toISOString().split("T")[0]}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                }}
              />
            </div>
            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  color: "#333",
                }}
              >
                Reason
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) =>
                  setFormData({ ...formData, reason: e.target.value })
                }
                required
                rows={4}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  resize: "vertical",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                onClick={() => setShowModal(false)}
                style={{
                  padding: "0.75rem 1.5rem",
                  background: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: "0.75rem 1.5rem",
                  background: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Submit
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
