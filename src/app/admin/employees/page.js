// // // // "use client";

// // // // import { useEffect, useState } from "react";
// // // // import { useDispatch, useSelector } from "react-redux";
// // // // import {
// // // //   fetchEmployees,
// // // //   createEmployee,
// // // //   deleteEmployee,
// // // // } from "@/lib/features/employeeSlice";
// // // // import Navbar from "@/components/Navbar";

// // // // export default function EmployeesPage() {
// // // //   const dispatch = useDispatch();
// // // //   const { employees, loading } = useSelector((state) => state.employee);
// // // //   const [showModal, setShowModal] = useState(false);
// // // //   const [formData, setFormData] = useState({
// // // //     full_name: "",
// // // //     email: "",
// // // //     role: "employee",
// // // //     password: "",
// // // //   });

// // // //   useEffect(() => {
// // // //     dispatch(fetchEmployees());
// // // //   }, [dispatch]);

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     await dispatch(createEmployee(formData));
// // // //     setShowModal(false);
// // // //     setFormData({ full_name: "", email: "", role: "employee", password: "" });
// // // //     dispatch(fetchEmployees());
// // // //   };

// // // //   const handleDelete = async (id) => {
// // // //     if (confirm("Are you sure you want to delete this employee?")) {
// // // //       await dispatch(deleteEmployee(id));
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div>
// // // //       <Navbar />
// // // //       <div style={{ padding: "2rem" }}>
// // // //         <div
// // // //           style={{
// // // //             display: "flex",
// // // //             justifyContent: "space-between",
// // // //             marginBottom: "2rem",
// // // //           }}
// // // //         >
// // // //           <h1>Employee Management</h1>
// // // //           <button
// // // //             onClick={() => setShowModal(true)}
// // // //             style={{
// // // //               padding: "0.75rem 1.5rem",
// // // //               background: "#28a745",
// // // //               color: "white",
// // // //               border: "none",
// // // //               borderRadius: "4px",
// // // //               cursor: "pointer",
// // // //             }}
// // // //           >
// // // //             Add Employee
// // // //           </button>
// // // //         </div>

// // // //         <div
// // // //           style={{
// // // //             background: "white",
// // // //             borderRadius: "8px",
// // // //             boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// // // //             overflow: "hidden",
// // // //           }}
// // // //         >
// // // //           <table style={{ width: "100%", borderCollapse: "collapse" }}>
// // // //             <thead style={{ background: "#f8f9fa" }}>
// // // //               <tr>
// // // //                 <th
// // // //                   style={{
// // // //                     padding: "1rem",
// // // //                     textAlign: "left",
// // // //                     borderBottom: "2px solid #dee2e6",
// // // //                   }}
// // // //                 >
// // // //                   Name
// // // //                 </th>
// // // //                 <th
// // // //                   style={{
// // // //                     padding: "1rem",
// // // //                     textAlign: "left",
// // // //                     borderBottom: "2px solid #dee2e6",
// // // //                   }}
// // // //                 >
// // // //                   Email
// // // //                 </th>
// // // //                 <th
// // // //                   style={{
// // // //                     padding: "1rem",
// // // //                     textAlign: "left",
// // // //                     borderBottom: "2px solid #dee2e6",
// // // //                   }}
// // // //                 >
// // // //                   Role
// // // //                 </th>
// // // //                 <th
// // // //                   style={{
// // // //                     padding: "1rem",
// // // //                     textAlign: "left",
// // // //                     borderBottom: "2px solid #dee2e6",
// // // //                   }}
// // // //                 >
// // // //                   Actions
// // // //                 </th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {employees.map((emp) => (
// // // //                 <tr key={emp._id}>
// // // //                   <td
// // // //                     style={{
// // // //                       padding: "1rem",
// // // //                       borderBottom: "1px solid #dee2e6",
// // // //                     }}
// // // //                   >
// // // //                     {emp.full_name}
// // // //                   </td>
// // // //                   <td
// // // //                     style={{
// // // //                       padding: "1rem",
// // // //                       borderBottom: "1px solid #dee2e6",
// // // //                     }}
// // // //                   >
// // // //                     {emp.email}
// // // //                   </td>
// // // //                   <td
// // // //                     style={{
// // // //                       padding: "1rem",
// // // //                       borderBottom: "1px solid #dee2e6",
// // // //                     }}
// // // //                   >
// // // //                     <span
// // // //                       style={{
// // // //                         padding: "0.25rem 0.5rem",
// // // //                         background: "#e7f3ff",
// // // //                         color: "#0066cc",
// // // //                         borderRadius: "4px",
// // // //                         fontSize: "12px",
// // // //                       }}
// // // //                     >
// // // //                       {emp.role}
// // // //                     </span>
// // // //                   </td>
// // // //                   <td
// // // //                     style={{
// // // //                       padding: "1rem",
// // // //                       borderBottom: "1px solid #dee2e6",
// // // //                     }}
// // // //                   >
// // // //                     <button
// // // //                       onClick={() => handleDelete(emp._id)}
// // // //                       style={{
// // // //                         padding: "0.5rem 1rem",
// // // //                         background: "#dc3545",
// // // //                         color: "white",
// // // //                         border: "none",
// // // //                         borderRadius: "4px",
// // // //                         cursor: "pointer",
// // // //                       }}
// // // //                     >
// // // //                       Delete
// // // //                     </button>
// // // //                   </td>
// // // //                 </tr>
// // // //               ))}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>

// // // //         {showModal && (
// // // //           <div
// // // //             style={{
// // // //               position: "fixed",
// // // //               inset: 0,
// // // //               background: "rgba(0,0,0,0.5)",
// // // //               display: "flex",
// // // //               alignItems: "center",
// // // //               justifyContent: "center",
// // // //               zIndex: 1000,
// // // //             }}
// // // //           >
// // // //             <div
// // // //               style={{
// // // //                 background: "white",
// // // //                 padding: "2rem",
// // // //                 borderRadius: "8px",
// // // //                 width: "100%",
// // // //                 maxWidth: "500px",
// // // //               }}
// // // //             >
// // // //               <h2 style={{ marginBottom: "1.5rem" }}>Create Employee</h2>
// // // //               <form onSubmit={handleSubmit}>
// // // //                 <div style={{ marginBottom: "1rem" }}>
// // // //                   <label style={{ display: "block", marginBottom: "0.5rem" }}>
// // // //                     Full Name
// // // //                   </label>
// // // //                   <input
// // // //                     type="text"
// // // //                     value={formData.full_name}
// // // //                     onChange={(e) =>
// // // //                       setFormData({ ...formData, full_name: e.target.value })
// // // //                     }
// // // //                     required
// // // //                     style={{
// // // //                       width: "100%",
// // // //                       padding: "0.75rem",
// // // //                       border: "1px solid #ddd",
// // // //                       borderRadius: "4px",
// // // //                     }}
// // // //                   />
// // // //                 </div>
// // // //                 <div style={{ marginBottom: "1rem" }}>
// // // //                   <label style={{ display: "block", marginBottom: "0.5rem" }}>
// // // //                     Email
// // // //                   </label>
// // // //                   <input
// // // //                     type="email"
// // // //                     value={formData.email}
// // // //                     onChange={(e) =>
// // // //                       setFormData({ ...formData, email: e.target.value })
// // // //                     }
// // // //                     required
// // // //                     style={{
// // // //                       width: "100%",
// // // //                       padding: "0.75rem",
// // // //                       border: "1px solid #ddd",
// // // //                       borderRadius: "4px",
// // // //                     }}
// // // //                   />
// // // //                 </div>
// // // //                 <div style={{ marginBottom: "1rem" }}>
// // // //                   <label style={{ display: "block", marginBottom: "0.5rem" }}>
// // // //                     Role
// // // //                   </label>
// // // //                   <select
// // // //                     value={formData.role}
// // // //                     onChange={(e) =>
// // // //                       setFormData({ ...formData, role: e.target.value })
// // // //                     }
// // // //                     style={{
// // // //                       width: "100%",
// // // //                       padding: "0.75rem",
// // // //                       border: "1px solid #ddd",
// // // //                       borderRadius: "4px",
// // // //                     }}
// // // //                   >
// // // //                     <option value="employee">Employee</option>
// // // //                     <option value="hr">HR</option>
// // // //                     <option value="admin">Admin</option>
// // // //                   </select>
// // // //                 </div>
// // // //                 <div style={{ marginBottom: "1.5rem" }}>
// // // //                   <label style={{ display: "block", marginBottom: "0.5rem" }}>
// // // //                     Password
// // // //                   </label>
// // // //                   <input
// // // //                     type="password"
// // // //                     value={formData.password}
// // // //                     onChange={(e) =>
// // // //                       setFormData({ ...formData, password: e.target.value })
// // // //                     }
// // // //                     placeholder="Leave empty for auto-generated"
// // // //                     style={{
// // // //                       width: "100%",
// // // //                       padding: "0.75rem",
// // // //                       border: "1px solid #ddd",
// // // //                       borderRadius: "4px",
// // // //                     }}
// // // //                   />
// // // //                 </div>
// // // //                 <div
// // // //                   style={{
// // // //                     display: "flex",
// // // //                     gap: "1rem",
// // // //                     justifyContent: "flex-end",
// // // //                   }}
// // // //                 >
// // // //                   <button
// // // //                     type="button"
// // // //                     onClick={() => setShowModal(false)}
// // // //                     style={{
// // // //                       padding: "0.75rem 1.5rem",
// // // //                       background: "#6c757d",
// // // //                       color: "white",
// // // //                       border: "none",
// // // //                       borderRadius: "4px",
// // // //                       cursor: "pointer",
// // // //                     }}
// // // //                   >
// // // //                     Cancel
// // // //                   </button>
// // // //                   <button
// // // //                     type="submit"
// // // //                     style={{
// // // //                       padding: "0.75rem 1.5rem",
// // // //                       background: "#28a745",
// // // //                       color: "white",
// // // //                       border: "none",
// // // //                       borderRadius: "4px",
// // // //                       cursor: "pointer",
// // // //                     }}
// // // //                   >
// // // //                     Create
// // // //                   </button>
// // // //                 </div>
// // // //               </form>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import {
// // //   fetchEmployees,
// // //   createEmployee,
// // //   deleteEmployee,
// // //   clearError,
// // //   clearSuccess,
// // // } from "@/lib/features/employeeSlice";
// // // import Navbar from "@/components/Navbar";
// // // import ProtectedRoute from "@/components/ProtectedRoute";
// // // import Modal from "@/components/Modal";
// // // import Alert from "@/components/Alert";

// // // export default function EmployeesPage() {
// // //   const dispatch = useDispatch();
// // //   const { employees, loading, error, success, meta } = useSelector(
// // //     (state) => state.employee
// // //   );
// // //   const [showModal, setShowModal] = useState(false);
// // //   const [searchTerm, setSearchTerm] = useState("");
// // //   const [formData, setFormData] = useState({
// // //     full_name: "",
// // //     email: "",
// // //     role: "employee",
// // //     password: "",
// // //   });

// // //   useEffect(() => {
// // //     dispatch(fetchEmployees());
// // //   }, [dispatch]);

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     const result = await dispatch(createEmployee(formData));
// // //     if (!result.error) {
// // //       setShowModal(false);
// // //       setFormData({ full_name: "", email: "", role: "employee", password: "" });
// // //       dispatch(fetchEmployees());
// // //     }
// // //   };

// // //   const handleDelete = async (id, name) => {
// // //     if (confirm(`Are you sure you want to delete ${name}?`)) {
// // //       await dispatch(deleteEmployee(id));
// // //     }
// // //   };

// // //   const filteredEmployees = employees.filter(
// // //     (emp) =>
// // //       emp.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // //       emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
// // //   );

// // //   const getRoleBadgeColor = (role) => {
// // //     switch (role) {
// // //       case "admin":
// // //         return { bg: "#fce4ec", color: "#c62828" };
// // //       case "hr":
// // //         return { bg: "#e3f2fd", color: "#1565c0" };
// // //       default:
// // //         return { bg: "#e8f5e9", color: "#2e7d32" };
// // //     }
// // //   };

// // //   return (
// // //     <ProtectedRoute allowedRoles={["admin", "hr"]}>
// // //       <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
// // //         <Navbar />
// // //         <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
// // //           {/* Header */}
// // //           <div
// // //             style={{
// // //               display: "flex",
// // //               justifyContent: "space-between",
// // //               alignItems: "center",
// // //               marginBottom: "2rem",
// // //               flexWrap: "wrap",
// // //               gap: "1rem",
// // //             }}
// // //           >
// // //             <div>
// // //               <h1
// // //                 style={{
// // //                   fontSize: "28px",
// // //                   color: "#1a1a2e",
// // //                   marginBottom: "0.5rem",
// // //                 }}
// // //               >
// // //                 Employee Management
// // //               </h1>
// // //               <p style={{ color: "#666" }}>
// // //                 {meta?.total || employees.length} employees total
// // //               </p>
// // //             </div>
// // //             <button
// // //               onClick={() => setShowModal(true)}
// // //               style={{
// // //                 padding: "0.875rem 1.5rem",
// // //                 background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
// // //                 color: "white",
// // //                 border: "none",
// // //                 borderRadius: "8px",
// // //                 cursor: "pointer",
// // //                 fontSize: "14px",
// // //                 fontWeight: "600",
// // //                 display: "flex",
// // //                 alignItems: "center",
// // //                 gap: "0.5rem",
// // //               }}
// // //             >
// // //               <span>➕</span> Add Employee
// // //             </button>
// // //           </div>

// // //           {/* Alerts */}
// // //           {error && (
// // //             <Alert
// // //               type="error"
// // //               message={error.message || "An error occurred"}
// // //               onClose={() => dispatch(clearError())}
// // //             />
// // //           )}
// // //           {success && (
// // //             <Alert
// // //               type="success"
// // //               message={success}
// // //               onClose={() => dispatch(clearSuccess())}
// // //             />
// // //           )}

// // //           {/* Search */}
// // //           <div style={{ marginBottom: "1.5rem" }}>
// // //             <input
// // //               type="text"
// // //               placeholder="Search employees by name or email..."
// // //               value={searchTerm}
// // //               onChange={(e) => setSearchTerm(e.target.value)}
// // //               style={{
// // //                 width: "100%",
// // //                 maxWidth: "400px",
// // //                 padding: "0.875rem 1rem",
// // //                 border: "2px solid #e0e0e0",
// // //                 borderRadius: "8px",
// // //                 fontSize: "14px",
// // //                 outline: "none",
// // //               }}
// // //             />
// // //           </div>

// // //           {/* Table */}
// // //           <div
// // //             style={{
// // //               background: "white",
// // //               borderRadius: "12px",
// // //               boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
// // //               overflow: "hidden",
// // //             }}
// // //           >
// // //             <table style={{ width: "100%", borderCollapse: "collapse" }}>
// // //               <thead style={{ background: "#f8f9fa" }}>
// // //                 <tr>
// // //                   <th
// // //                     style={{
// // //                       padding: "1rem",
// // //                       textAlign: "left",
// // //                       fontWeight: "600",
// // //                       color: "#1a1a2e",
// // //                     }}
// // //                   >
// // //                     Employee
// // //                   </th>
// // //                   <th
// // //                     style={{
// // //                       padding: "1rem",
// // //                       textAlign: "left",
// // //                       fontWeight: "600",
// // //                       color: "#1a1a2e",
// // //                     }}
// // //                   >
// // //                     Email
// // //                   </th>
// // //                   <th
// // //                     style={{
// // //                       padding: "1rem",
// // //                       textAlign: "left",
// // //                       fontWeight: "600",
// // //                       color: "#1a1a2e",
// // //                     }}
// // //                   >
// // //                     Role
// // //                   </th>
// // //                   <th
// // //                     style={{
// // //                       padding: "1rem",
// // //                       textAlign: "left",
// // //                       fontWeight: "600",
// // //                       color: "#1a1a2e",
// // //                     }}
// // //                   >
// // //                     Joined
// // //                   </th>
// // //                   <th
// // //                     style={{
// // //                       padding: "1rem",
// // //                       textAlign: "center",
// // //                       fontWeight: "600",
// // //                       color: "#1a1a2e",
// // //                     }}
// // //                   >
// // //                     Actions
// // //                   </th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {loading ? (
// // //                   <tr>
// // //                     <td
// // //                       colSpan="5"
// // //                       style={{
// // //                         padding: "3rem",
// // //                         textAlign: "center",
// // //                         color: "#666",
// // //                       }}
// // //                     >
// // //                       Loading employees...
// // //                     </td>
// // //                   </tr>
// // //                 ) : filteredEmployees.length === 0 ? (
// // //                   <tr>
// // //                     <td
// // //                       colSpan="5"
// // //                       style={{
// // //                         padding: "3rem",
// // //                         textAlign: "center",
// // //                         color: "#666",
// // //                       }}
// // //                     >
// // //                       No employees found
// // //                     </td>
// // //                   </tr>
// // //                 ) : (
// // //                   filteredEmployees.map((emp) => {
// // //                     const badgeColor = getRoleBadgeColor(emp.role);
// // //                     return (
// // //                       <tr
// // //                         key={emp._id}
// // //                         style={{ borderBottom: "1px solid #eee" }}
// // //                       >
// // //                         <td style={{ padding: "1rem" }}>
// // //                           <div
// // //                             style={{
// // //                               display: "flex",
// // //                               alignItems: "center",
// // //                               gap: "0.75rem",
// // //                             }}
// // //                           >
// // //                             <div
// // //                               style={{
// // //                                 width: "40px",
// // //                                 height: "40px",
// // //                                 borderRadius: "50%",
// // //                                 background:
// // //                                   "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
// // //                                 display: "flex",
// // //                                 alignItems: "center",
// // //                                 justifyContent: "center",
// // //                                 color: "white",
// // //                                 fontWeight: "600",
// // //                               }}
// // //                             >
// // //                               {emp.full_name?.charAt(0).toUpperCase()}
// // //                             </div>
// // //                             <span
// // //                               style={{ fontWeight: "500", color: "#1a1a2e" }}
// // //                             >
// // //                               {emp.full_name}
// // //                             </span>
// // //                           </div>
// // //                         </td>
// // //                         <td style={{ padding: "1rem", color: "#666" }}>
// // //                           {emp.email}
// // //                         </td>
// // //                         <td style={{ padding: "1rem" }}>
// // //                           <span
// // //                             style={{
// // //                               padding: "0.35rem 0.75rem",
// // //                               background: badgeColor.bg,
// // //                               color: badgeColor.color,
// // //                               borderRadius: "20px",
// // //                               fontSize: "12px",
// // //                               fontWeight: "600",
// // //                               textTransform: "capitalize",
// // //                             }}
// // //                           >
// // //                             {emp.role}
// // //                           </span>
// // //                         </td>
// // //                         <td style={{ padding: "1rem", color: "#666" }}>
// // //                           {new Date(emp.createdAt).toLocaleDateString()}
// // //                         </td>
// // //                         <td style={{ padding: "1rem", textAlign: "center" }}>
// // //                           <button
// // //                             onClick={() => handleDelete(emp._id, emp.full_name)}
// // //                             style={{
// // //                               padding: "0.5rem 1rem",
// // //                               background: "#fee",
// // //                               color: "#c62828",
// // //                               border: "none",
// // //                               borderRadius: "6px",
// // //                               cursor: "pointer",
// // //                               fontSize: "13px",
// // //                               fontWeight: "500",
// // //                             }}
// // //                           >
// // //                             Delete
// // //                           </button>
// // //                         </td>
// // //                       </tr>
// // //                     );
// // //                   })
// // //                 )}
// // //               </tbody>
// // //             </table>
// // //           </div>

// // //           {/* Create Modal */}
// // //           <Modal
// // //             isOpen={showModal}
// // //             onClose={() => setShowModal(false)}
// // //             title="Add New Employee"
// // //           >
// // //             <form onSubmit={handleSubmit}>
// // //               <div style={{ marginBottom: "1rem" }}>
// // //                 <label
// // //                   style={{
// // //                     display: "block",
// // //                     marginBottom: "0.5rem",
// // //                     fontWeight: "500",
// // //                     color: "#333",
// // //                   }}
// // //                 >
// // //                   Full Name *
// // //                 </label>
// // //                 <input
// // //                   type="text"
// // //                   value={formData.full_name}
// // //                   onChange={(e) =>
// // //                     setFormData({ ...formData, full_name: e.target.value })
// // //                   }
// // //                   required
// // //                   style={{
// // //                     width: "100%",
// // //                     padding: "0.75rem",
// // //                     border: "2px solid #e0e0e0",
// // //                     borderRadius: "6px",
// // //                     fontSize: "14px",
// // //                   }}
// // //                 />
// // //               </div>
// // //               <div style={{ marginBottom: "1rem" }}>
// // //                 <label
// // //                   style={{
// // //                     display: "block",
// // //                     marginBottom: "0.5rem",
// // //                     fontWeight: "500",
// // //                     color: "#333",
// // //                   }}
// // //                 >
// // //                   Email *
// // //                 </label>
// // //                 <input
// // //                   type="email"
// // //                   value={formData.email}
// // //                   onChange={(e) =>
// // //                     setFormData({ ...formData, email: e.target.value })
// // //                   }
// // //                   required
// // //                   style={{
// // //                     width: "100%",
// // //                     padding: "0.75rem",
// // //                     border: "2px solid #e0e0e0",
// // //                     borderRadius: "6px",
// // //                     fontSize: "14px",
// // //                   }}
// // //                 />
// // //               </div>
// // //               <div style={{ marginBottom: "1rem" }}>
// // //                 <label
// // //                   style={{
// // //                     display: "block",
// // //                     marginBottom: "0.5rem",
// // //                     fontWeight: "500",
// // //                     color: "#333",
// // //                   }}
// // //                 >
// // //                   Role
// // //                 </label>
// // //                 <select
// // //                   value={formData.role}
// // //                   onChange={(e) =>
// // //                     setFormData({ ...formData, role: e.target.value })
// // //                   }
// // //                   style={{
// // //                     width: "100%",
// // //                     padding: "0.75rem",
// // //                     border: "2px solid #e0e0e0",
// // //                     borderRadius: "6px",
// // //                     fontSize: "14px",
// // //                   }}
// // //                 >
// // //                   <option value="employee">Employee</option>
// // //                   <option value="hr">HR</option>
// // //                   <option value="admin">Admin</option>
// // //                 </select>
// // //               </div>
// // //               <div style={{ marginBottom: "1.5rem" }}>
// // //                 <label
// // //                   style={{
// // //                     display: "block",
// // //                     marginBottom: "0.5rem",
// // //                     fontWeight: "500",
// // //                     color: "#333",
// // //                   }}
// // //                 >
// // //                   Password
// // //                 </label>
// // //                 <input
// // //                   type="password"
// // //                   value={formData.password}
// // //                   onChange={(e) =>
// // //                     setFormData({ ...formData, password: e.target.value })
// // //                   }
// // //                   placeholder="Leave empty for auto-generated"
// // //                   style={{
// // //                     width: "100%",
// // //                     padding: "0.75rem",
// // //                     border: "2px solid #e0e0e0",
// // //                     borderRadius: "6px",
// // //                     fontSize: "14px",
// // //                   }}
// // //                 />
// // //               </div>
// // //               <div
// // //                 style={{
// // //                   display: "flex",
// // //                   gap: "1rem",
// // //                   justifyContent: "flex-end",
// // //                 }}
// // //               >
// // //                 <button
// // //                   type="button"
// // //                   onClick={() => setShowModal(false)}
// // //                   style={{
// // //                     padding: "0.75rem 1.5rem",
// // //                     background: "#f0f0f0",
// // //                     color: "#333",
// // //                     border: "none",
// // //                     borderRadius: "6px",
// // //                     cursor: "pointer",
// // //                     fontWeight: "500",
// // //                   }}
// // //                 >
// // //                   Cancel
// // //                 </button>
// // //                 <button
// // //                   type="submit"
// // //                   disabled={loading}
// // //                   style={{
// // //                     padding: "0.75rem 1.5rem",
// // //                     background: loading ? "#999" : "#667eea",
// // //                     color: "white",
// // //                     border: "none",
// // //                     borderRadius: "6px",
// // //                     cursor: loading ? "not-allowed" : "pointer",
// // //                     fontWeight: "500",
// // //                   }}
// // //                 >
// // //                   {loading ? "Creating..." : "Create Employee"}
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </Modal>
// // //         </div>
// // //       </div>
// // //     </ProtectedRoute>
// // //   );
// // // }

// // "use client";

// // import { useEffect, useState } from "react";
// // import { useSelector } from "react-redux";
// // import { useRouter } from "next/navigation";
// // import Navbar from "@/components/Navbar";
// // import DashboardCard from "@/components/DashboardCard";
// // import { employeeAPI } from "@/lib/api/employee";
// // import { attendanceAPI } from "@/lib/api/attendance";
// // import { leaveAPI } from "@/lib/api/leave";

// // export default function AdminDashboard() {
// //   const { user } = useSelector((state) => state.auth);
// //   const router = useRouter();
// //   const [stats, setStats] = useState({
// //     totalEmployees: 0,
// //     presentToday: 0,
// //     pendingLeaves: 0,
// //   });

// //   useEffect(() => {
// //     if (user && user.role !== "admin") {
// //       router.push("/dashboard");
// //     }
// //   }, [user, router]);

// //   useEffect(() => {
// //     fetchStats();
// //   }, []);

// //   const fetchStats = async () => {
// //     try {
// //       const [employeesRes, attendanceRes, leavesRes] = await Promise.all([
// //         employeeAPI.getEmployees({ limit: 1 }),
// //         attendanceAPI.getAllAttendance({
// //           from: new Date().toISOString().split("T")[0],
// //         }),
// //         leaveAPI.getAllLeaves({ status: "Pending" }),
// //       ]);

// //       setStats({
// //         totalEmployees: employeesRes.data?.meta?.total || 0,
// //         presentToday: attendanceRes.data?.attendance?.length || 0,
// //         pendingLeaves:
// //           leavesRes.data?.leaves?.filter((l) => l.status === "Pending")
// //             .length || 0,
// //       });
// //     } catch (error) {
// //       console.error("Error fetching stats:", error);
// //     }
// //   };

// //   return (
// //     <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
// //       <Navbar />
// //       <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
// //         <div style={{ marginBottom: "2rem" }}>
// //           <h1 style={{ color: "#333", marginBottom: "0.5rem" }}>
// //             Admin Dashboard
// //           </h1>
// //           <p style={{ color: "#666" }}>
// //             Welcome back, {user?.full_name}! Here&apos;s your overview.
// //           </p>
// //         </div>

// //         {/* Stats Cards */}
// //         <div
// //           style={{
// //             display: "grid",
// //             gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
// //             gap: "1rem",
// //             marginBottom: "2rem",
// //           }}
// //         >
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "12px",
// //               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <p style={{ color: "#666", fontSize: "14px" }}>Total Employees</p>
// //             <h2 style={{ color: "#333", fontSize: "32px", margin: "0.5rem 0" }}>
// //               {stats.totalEmployees}
// //             </h2>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "12px",
// //               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <p style={{ color: "#666", fontSize: "14px" }}>Present Today</p>
// //             <h2
// //               style={{ color: "#28a745", fontSize: "32px", margin: "0.5rem 0" }}
// //             >
// //               {stats.presentToday}
// //             </h2>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "12px",
// //               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <p style={{ color: "#666", fontSize: "14px" }}>Pending Leaves</p>
// //             <h2
// //               style={{ color: "#ffc107", fontSize: "32px", margin: "0.5rem 0" }}
// //             >
// //               {stats.pendingLeaves}
// //             </h2>
// //           </div>
// //         </div>

// //         {/* Quick Actions */}
// //         <h2 style={{ color: "#333", marginBottom: "1rem" }}>Quick Actions</h2>
// //         <div
// //           style={{
// //             display: "grid",
// //             gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
// //             gap: "1rem",
// //           }}
// //         >
// //           <DashboardCard
// //             title="Manage Employees"
// //             description="View, add, and manage employee records"
// //             href="/admin/employees"
// //             icon="👥"
// //             color="#007bff"
// //           />
// //           <DashboardCard
// //             title="View Attendance"
// //             description="Track employee attendance records"
// //             href="/admin/attendance"
// //             icon="📊"
// //             color="#28a745"
// //           />
// //           <DashboardCard
// //             title="Leave Requests"
// //             description="Review and approve leave applications"
// //             href="/admin/leaves"
// //             icon="📝"
// //             color="#ffc107"
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchEmployees,
//   createEmployee,
//   deleteEmployee,
//   clearError,
//   clearSuccess,
// } from "@/lib/features/employeeSlice";
// import Navbar from "@/components/Navbar";
// import Modal from "@/components/Modal";
// import Alert from "@/components/Alert";

// export default function AdminEmployeesPage() {
//   const dispatch = useDispatch();
//   const { employees, loading, error, success, meta } = useSelector(
//     (state) => state.employee
//   );
//   const { user, isAuthenticated, initialized } = useSelector(
//     (state) => state.auth
//   );

//   const [showModal, setShowModal] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [formData, setFormData] = useState({
//     full_name: "",
//     email: "",
//     role: "employee",
//     password: "",
//   });

//   // Fetch employees on mount
//   useEffect(() => {
//     if (initialized && isAuthenticated) {
//       dispatch(fetchEmployees());
//     }
//   }, [dispatch, initialized, isAuthenticated]);

//   // Clear success message after 3 seconds
//   useEffect(() => {
//     if (success) {
//       const timer = setTimeout(() => dispatch(clearSuccess()), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [success, dispatch]);

//   const resetForm = () => {
//     setFormData({
//       full_name: "",
//       email: "",
//       role: "employee",
//       password: "",
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const result = await dispatch(createEmployee(formData));
//     if (!result.error) {
//       setShowModal(false);
//       resetForm();
//       dispatch(fetchEmployees());
//     }
//   };

//   const handleDelete = async (emp) => {
//     if (emp._id === user?._id) {
//       alert("You cannot delete your own account!");
//       return;
//     }

//     if (window.confirm(`Are you sure you want to delete ${emp.full_name}?`)) {
//       await dispatch(deleteEmployee(emp._id));
//     }
//   };

//   // Filter employees
//   const filteredEmployees = (employees || []).filter(
//     (emp) =>
//       emp.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const getRoleBadgeColor = (role) => {
//     switch (role) {
//       case "admin":
//         return { bg: "#fce4ec", color: "#c62828" };
//       case "hr":
//         return { bg: "#e3f2fd", color: "#1565c0" };
//       default:
//         return { bg: "#e8f5e9", color: "#2e7d32" };
//     }
//   };

//   // Show loading state
//   if (!initialized || !isAuthenticated) {
//     return (
//       <div
//         style={{
//           minHeight: "100vh",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//         }}
//       >
//         <p>Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
//       <Navbar />
//       <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
//         {/* Header */}
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "2rem",
//             flexWrap: "wrap",
//             gap: "1rem",
//           }}
//         >
//           <div>
//             <h1
//               style={{
//                 fontSize: "28px",
//                 color: "#1a1a2e",
//                 marginBottom: "0.5rem",
//               }}
//             >
//               👥 Employee Management
//             </h1>
//             <p style={{ color: "#666" }}>
//               {meta?.total || employees?.length || 0} employees total
//             </p>
//           </div>
//           <button
//             onClick={() => {
//               resetForm();
//               setShowModal(true);
//             }}
//             style={{
//               padding: "0.875rem 1.5rem",
//               background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//               color: "white",
//               border: "none",
//               borderRadius: "8px",
//               cursor: "pointer",
//               fontSize: "14px",
//               fontWeight: "600",
//             }}
//           >
//             ➕ Add Employee
//           </button>
//         </div>

//         {/* Alerts */}
//         {error && (
//           <Alert
//             type="error"
//             message={error.message || "An error occurred"}
//             onClose={() => dispatch(clearError())}
//           />
//         )}
//         {success && (
//           <Alert
//             type="success"
//             message={success}
//             onClose={() => dispatch(clearSuccess())}
//           />
//         )}

//         {/* Search */}
//         <div style={{ marginBottom: "1.5rem" }}>
//           <input
//             type="text"
//             placeholder="🔍 Search by name or email..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             style={{
//               width: "100%",
//               maxWidth: "400px",
//               padding: "0.875rem 1rem",
//               border: "2px solid #e0e0e0",
//               borderRadius: "8px",
//               fontSize: "14px",
//               outline: "none",
//             }}
//           />
//         </div>

//         {/* Table */}
//         <div
//           style={{
//             background: "white",
//             borderRadius: "12px",
//             boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
//             overflow: "hidden",
//           }}
//         >
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead style={{ background: "#f8f9fa" }}>
//               <tr>
//                 <th style={tableHeaderStyle}>Employee</th>
//                 <th style={tableHeaderStyle}>Email</th>
//                 <th style={tableHeaderStyle}>Role</th>
//                 <th style={tableHeaderStyle}>Joined</th>
//                 <th style={{ ...tableHeaderStyle, textAlign: "center" }}>
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan="5"
//                     style={{
//                       padding: "3rem",
//                       textAlign: "center",
//                       color: "#666",
//                     }}
//                   >
//                     Loading employees...
//                   </td>
//                 </tr>
//               ) : filteredEmployees.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan="5"
//                     style={{
//                       padding: "3rem",
//                       textAlign: "center",
//                       color: "#666",
//                     }}
//                   >
//                     {searchTerm
//                       ? "No employees match your search"
//                       : "No employees found"}
//                   </td>
//                 </tr>
//               ) : (
//                 filteredEmployees.map((emp) => {
//                   const badgeColor = getRoleBadgeColor(emp.role);
//                   const isCurrentUser = emp._id === user?._id;

//                   return (
//                     <tr
//                       key={emp._id}
//                       style={{
//                         borderBottom: "1px solid #eee",
//                         background: isCurrentUser ? "#f8f9ff" : "white",
//                       }}
//                     >
//                       <td style={{ padding: "1rem" }}>
//                         <div
//                           style={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: "0.75rem",
//                           }}
//                         >
//                           <div
//                             style={{
//                               width: "40px",
//                               height: "40px",
//                               borderRadius: "50%",
//                               background:
//                                 "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//                               display: "flex",
//                               alignItems: "center",
//                               justifyContent: "center",
//                               color: "white",
//                               fontWeight: "600",
//                             }}
//                           >
//                             {emp.full_name?.charAt(0).toUpperCase()}
//                           </div>
//                           <div>
//                             <span
//                               style={{ fontWeight: "500", color: "#1a1a2e" }}
//                             >
//                               {emp.full_name}
//                             </span>
//                             {isCurrentUser && (
//                               <span
//                                 style={{
//                                   marginLeft: "0.5rem",
//                                   fontSize: "11px",
//                                   color: "#667eea",
//                                 }}
//                               >
//                                 (You)
//                               </span>
//                             )}
//                           </div>
//                         </div>
//                       </td>
//                       <td style={{ padding: "1rem", color: "#666" }}>
//                         {emp.email}
//                       </td>
//                       <td style={{ padding: "1rem" }}>
//                         <span
//                           style={{
//                             padding: "0.35rem 0.75rem",
//                             background: badgeColor.bg,
//                             color: badgeColor.color,
//                             borderRadius: "20px",
//                             fontSize: "12px",
//                             fontWeight: "600",
//                             textTransform: "capitalize",
//                           }}
//                         >
//                           {emp.role}
//                         </span>
//                       </td>
//                       <td style={{ padding: "1rem", color: "#666" }}>
//                         {new Date(emp.createdAt).toLocaleDateString()}
//                       </td>
//                       <td style={{ padding: "1rem", textAlign: "center" }}>
//                         <button
//                           onClick={() => handleDelete(emp)}
//                           disabled={isCurrentUser}
//                           style={{
//                             padding: "0.5rem 1rem",
//                             background: isCurrentUser ? "#e0e0e0" : "#ffebee",
//                             color: isCurrentUser ? "#999" : "#c62828",
//                             border: "none",
//                             borderRadius: "6px",
//                             cursor: isCurrentUser ? "not-allowed" : "pointer",
//                             fontSize: "13px",
//                           }}
//                         >
//                           🗑️ Delete
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Create Modal */}
//         <Modal
//           isOpen={showModal}
//           onClose={() => {
//             setShowModal(false);
//             resetForm();
//           }}
//           title="➕ Add New Employee"
//         >
//           <form onSubmit={handleSubmit}>
//             <div style={{ marginBottom: "1rem" }}>
//               <label style={labelStyle}>Full Name *</label>
//               <input
//                 type="text"
//                 value={formData.full_name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, full_name: e.target.value })
//                 }
//                 required
//                 placeholder="Enter full name"
//                 style={inputStyle}
//               />
//             </div>
//             <div style={{ marginBottom: "1rem" }}>
//               <label style={labelStyle}>Email *</label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) =>
//                   setFormData({ ...formData, email: e.target.value })
//                 }
//                 required
//                 placeholder="Enter email"
//                 style={inputStyle}
//               />
//             </div>
//             <div style={{ marginBottom: "1rem" }}>
//               <label style={labelStyle}>Role</label>
//               <select
//                 value={formData.role}
//                 onChange={(e) =>
//                   setFormData({ ...formData, role: e.target.value })
//                 }
//                 style={inputStyle}
//               >
//                 <option value="employee">Employee</option>
//                 <option value="hr">HR</option>
//                 <option value="admin">Admin</option>
//               </select>
//             </div>
//             <div style={{ marginBottom: "1.5rem" }}>
//               <label style={labelStyle}>Password</label>
//               <input
//                 type="password"
//                 value={formData.password}
//                 onChange={(e) =>
//                   setFormData({ ...formData, password: e.target.value })
//                 }
//                 placeholder="Leave empty for auto-generated"
//                 style={inputStyle}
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
//                 onClick={() => {
//                   setShowModal(false);
//                   resetForm();
//                 }}
//                 style={cancelBtnStyle}
//               >
//                 Cancel
//               </button>
//               <button type="submit" disabled={loading} style={submitBtnStyle}>
//                 {loading ? "Creating..." : "Create Employee"}
//               </button>
//             </div>
//           </form>
//         </Modal>
//       </div>
//     </div>
//   );
// }

// // Styles
// const tableHeaderStyle = {
//   padding: "1rem",
//   textAlign: "left",
//   fontWeight: "600",
//   color: "#1a1a2e",
//   borderBottom: "2px solid #e0e0e0",
// };

// const labelStyle = {
//   display: "block",
//   marginBottom: "0.5rem",
//   fontWeight: "500",
//   color: "#333",
//   fontSize: "14px",
// };

// const inputStyle = {
//   width: "100%",
//   padding: "0.75rem",
//   border: "2px solid #e0e0e0",
//   borderRadius: "8px",
//   fontSize: "14px",
//   outline: "none",
// };

// const cancelBtnStyle = {
//   padding: "0.75rem 1.5rem",
//   background: "#f0f0f0",
//   color: "#333",
//   border: "none",
//   borderRadius: "8px",
//   cursor: "pointer",
//   fontWeight: "500",
// };

// const submitBtnStyle = {
//   padding: "0.75rem 1.5rem",
//   background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//   color: "white",
//   border: "none",
//   borderRadius: "8px",
//   cursor: "pointer",
//   fontWeight: "600",
// };

"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchEmployees,
  createEmployee,
  deleteEmployee,
  clearError,
} from "@/lib/features/employeeSlice";
import Navbar from "@/components/Navbar";
import Modal from "@/components/Modal";
import Alert from "@/components/Alert";

export default function AdminEmployeesPage() {
  const dispatch = useDispatch();
  const { employees, loading, error, meta } = useSelector(
    (state) => state.employee
  );
  const { user, isAuthenticated, initialized } = useSelector(
    (state) => state.auth
  );

  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    role: "employee",
    password: "",
  });

  useEffect(() => {
    if (initialized && isAuthenticated) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, initialized, isAuthenticated]);

  // Auto-hide success message
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const resetForm = () => {
    setFormData({
      full_name: "",
      email: "",
      role: "employee",
      password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createEmployee(formData));
    if (!result.error) {
      setShowModal(false);
      resetForm();
      setSuccessMessage("Employee created successfully!");
      dispatch(fetchEmployees());
    }
  };

  const handleDelete = async (emp) => {
    if (emp._id === user?._id) {
      alert("You cannot delete your own account!");
      return;
    }

    if (window.confirm(`Are you sure you want to delete ${emp.full_name}?`)) {
      const result = await dispatch(deleteEmployee(emp._id));
      if (!result.error) {
        setSuccessMessage("Employee deleted successfully!");
      }
    }
  };

  const filteredEmployees = (employees || []).filter(
    (emp) =>
      emp.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "admin":
        return { bg: "#fce4ec", color: "#c62828" };
      case "hr":
        return { bg: "#e3f2fd", color: "#1565c0" };
      default:
        return { bg: "#e8f5e9", color: "#2e7d32" };
    }
  };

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

  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "28px",
                color: "#1a1a2e",
                marginBottom: "0.5rem",
              }}
            >
              👥 Employee Management
            </h1>
            <p style={{ color: "#666" }}>
              {meta?.total || employees?.length || 0} employees total
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            style={{
              padding: "0.875rem 1.5rem",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            ➕ Add Employee
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <Alert
            type="error"
            message={error.message || "An error occurred"}
            onClose={() => dispatch(clearError())}
          />
        )}
        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onClose={() => setSuccessMessage("")}
          />
        )}

        {/* Search */}
        <div style={{ marginBottom: "1.5rem" }}>
          <input
            type="text"
            placeholder="🔍 Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              maxWidth: "400px",
              padding: "0.875rem 1rem",
              border: "2px solid #e0e0e0",
              borderRadius: "8px",
              fontSize: "14px",
              outline: "none",
            }}
          />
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
                <th style={tableHeaderStyle}>Email</th>
                <th style={tableHeaderStyle}>Role</th>
                <th style={tableHeaderStyle}>Joined</th>
                <th style={{ ...tableHeaderStyle, textAlign: "center" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="5"
                    style={{
                      padding: "3rem",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    Loading employees...
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    style={{
                      padding: "3rem",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    {searchTerm
                      ? "No employees match your search"
                      : "No employees found"}
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => {
                  const badgeColor = getRoleBadgeColor(emp.role);
                  const isCurrentUser = emp._id === user?._id;

                  return (
                    <tr
                      key={emp._id}
                      style={{
                        borderBottom: "1px solid #eee",
                        background: isCurrentUser ? "#f8f9ff" : "white",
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
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "white",
                              fontWeight: "600",
                            }}
                          >
                            {emp.full_name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span
                              style={{ fontWeight: "500", color: "#1a1a2e" }}
                            >
                              {emp.full_name}
                            </span>
                            {isCurrentUser && (
                              <span
                                style={{
                                  marginLeft: "0.5rem",
                                  fontSize: "11px",
                                  color: "#667eea",
                                }}
                              >
                                (You)
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "1rem", color: "#666" }}>
                        {emp.email}
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <span
                          style={{
                            padding: "0.35rem 0.75rem",
                            background: badgeColor.bg,
                            color: badgeColor.color,
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "600",
                            textTransform: "capitalize",
                          }}
                        >
                          {emp.role}
                        </span>
                      </td>
                      <td style={{ padding: "1rem", color: "#666" }}>
                        {new Date(emp.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: "1rem", textAlign: "center" }}>
                        <button
                          onClick={() => handleDelete(emp)}
                          disabled={isCurrentUser}
                          style={{
                            padding: "0.5rem 1rem",
                            background: isCurrentUser ? "#e0e0e0" : "#ffebee",
                            color: isCurrentUser ? "#999" : "#c62828",
                            border: "none",
                            borderRadius: "6px",
                            cursor: isCurrentUser ? "not-allowed" : "pointer",
                            fontSize: "13px",
                          }}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Create Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          title="➕ Add New Employee"
        >
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Full Name *</label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
                required
                placeholder="Enter full name"
                style={inputStyle}
              />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                placeholder="Enter email"
                style={inputStyle}
              />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Role</label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                style={inputStyle}
              >
                <option value="employee">Employee</option>
                <option value="hr">HR</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={labelStyle}>Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Leave empty for auto-generated"
                style={inputStyle}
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
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                style={cancelBtnStyle}
              >
                Cancel
              </button>
              <button type="submit" disabled={loading} style={submitBtnStyle}>
                {loading ? "Creating..." : "Create Employee"}
              </button>
            </div>
          </form>
        </Modal>
      </div>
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

const labelStyle = {
  display: "block",
  marginBottom: "0.5rem",
  fontWeight: "500",
  color: "#333",
  fontSize: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  border: "2px solid #e0e0e0",
  borderRadius: "8px",
  fontSize: "14px",
  outline: "none",
};

const cancelBtnStyle = {
  padding: "0.75rem 1.5rem",
  background: "#f0f0f0",
  color: "#333",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "500",
};

const submitBtnStyle = {
  padding: "0.75rem 1.5rem",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};
