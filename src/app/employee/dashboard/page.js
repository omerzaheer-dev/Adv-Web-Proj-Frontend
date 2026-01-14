// // "use client";

// // import { useSelector } from "react-redux";
// // import Navbar from "@/components/Navbar";

// // export default function EmployeeDashboard() {
// //   const { user } = useSelector((state) => state.auth);

// //   return (
// //     <div>
// //       <Navbar />
// //       <div style={{ padding: "2rem" }}>
// //         <h1>Employee Dashboard</h1>
// //         <p>Welcome, {user?.full_name}!</p>

// //         <div
// //           style={{
// //             marginTop: "2rem",
// //             display: "grid",
// //             gridTemplateColumns: "repeat(2, 1fr)",
// //             gap: "1rem",
// //           }}
// //         >
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "8px",
// //               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <h3>My Profile</h3>
// //             <p>View and update your profile</p>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "8px",
// //               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <h3>Apply for Leave</h3>
// //             <p>Submit leave requests</p>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useSelector } from "react-redux";
// import Navbar from "@/components/Navbar";
// import ProtectedRoute from "@/components/ProtectedRoute";
// import Link from "next/link";

// export default function EmployeeDashboard() {
//   const { user } = useSelector((state) => state.auth);

//   const quickLinks = [
//     {
//       href: "/employee/attendance",
//       label: "My Attendance",
//       icon: "📊",
//       desc: "Check in/out and view history",
//     },
//     {
//       href: "/employee/leaves",
//       label: "My Leaves",
//       icon: "📝",
//       desc: "Apply for and track leaves",
//     },
//   ];

//   return (
//     <ProtectedRoute allowedRoles={["employee"]}>
//       <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
//         <Navbar />
//         <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
//           <div style={{ marginBottom: "2rem" }}>
//             <h1
//               style={{
//                 fontSize: "28px",
//                 color: "#1a1a2e",
//                 marginBottom: "0.5rem",
//               }}
//             >
//               Employee Dashboard
//             </h1>
//             <p style={{ color: "#666" }}>Welcome, {user?.full_name}!</p>
//           </div>

//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//               gap: "1.5rem",
//             }}
//           >
//             {quickLinks.map((link, index) => (
//               <Link
//                 key={index}
//                 href={link.href}
//                 style={{ textDecoration: "none" }}
//               >
//                 <div
//                   style={{
//                     background: "white",
//                     padding: "2rem",
//                     borderRadius: "12px",
//                     boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
//                     transition: "transform 0.2s",
//                     cursor: "pointer",
//                   }}
//                   onMouseOver={(e) =>
//                     (e.currentTarget.style.transform = "translateY(-4px)")
//                   }
//                   onMouseOut={(e) =>
//                     (e.currentTarget.style.transform = "translateY(0)")
//                   }
//                 >
//                   <span style={{ fontSize: "48px" }}>{link.icon}</span>
//                   <h3
//                     style={{
//                       fontSize: "20px",
//                       fontWeight: "600",
//                       color: "#1a1a2e",
//                       marginTop: "1rem",
//                     }}
//                   >
//                     {link.label}
//                   </h3>
//                   <p
//                     style={{
//                       fontSize: "14px",
//                       color: "#666",
//                       marginTop: "0.5rem",
//                     }}
//                   >
//                     {link.desc}
//                   </p>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </ProtectedRoute>
//   );
// }

"use client";

import { useSelector } from "react-redux";
import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";

export default function EmployeeDashboard() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ color: "#333", marginBottom: "0.5rem" }}>
            Welcome, {user?.full_name}!
          </h1>
          <p style={{ color: "#666" }}>
            Here&apos;s your employee portal overview.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
          }}
        >
          <DashboardCard
            title="My Attendance"
            description="Check in/out and view attendance history"
            href="/employee/attendance"
            icon="⏰"
            color="#007bff"
          />
          <DashboardCard
            title="My Leaves"
            description="Apply for leaves and track status"
            href="/employee/leaves"
            icon="📅"
            color="#28a745"
          />
        </div>
      </div>
    </div>
  );
}
