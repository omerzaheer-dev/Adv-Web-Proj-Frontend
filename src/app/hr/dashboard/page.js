// // "use client";

// // import { useSelector } from "react-redux";
// // import Navbar from "@/components/Navbar";
// // import { useRouter } from "next/navigation";
// // import { useEffect } from "react";

// // export default function HRDashboard() {
// //   const { user } = useSelector((state) => state.auth);
// //   const router = useRouter();

// //   useEffect(() => {
// //     if (user && user.role !== "hr") {
// //       router.push("/dashboard");
// //     }
// //   }, [user, router]);

// //   return (
// //     <div>
// //       <Navbar />
// //       <div style={{ padding: "2rem" }}>
// //         <h1>HR Dashboard</h1>
// //         <p>Welcome to the HR panel, {user?.full_name}!</p>

// //         <div
// //           style={{
// //             marginTop: "2rem",
// //             display: "grid",
// //             gridTemplateColumns: "repeat(3, 1fr)",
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
// //             <h3>Employee Management</h3>
// //             <p>Manage employee records</p>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "8px",
// //               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <h3>Leave Requests</h3>
// //             <p>Review and approve leaves</p>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "8px",
// //               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <h3>Attendance</h3>
// //             <p>Track employee attendance</p>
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

// export default function HRDashboard() {
//   const { user } = useSelector((state) => state.auth);

//   const quickLinks = [
//     {
//       href: "/admin/employees",
//       label: "Employee Management",
//       icon: "👥",
//       desc: "Manage employee records",
//     },
//     {
//       href: "/hr/leaves",
//       label: "Leave Requests",
//       icon: "📝",
//       desc: "Review and approve leaves",
//     },
//     {
//       href: "/hr/attendance",
//       label: "Attendance",
//       icon: "📊",
//       desc: "Track employee attendance",
//     },
//   ];

//   return (
//     <ProtectedRoute allowedRoles={["hr"]}>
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
//               HR Dashboard
//             </h1>
//             <p style={{ color: "#666" }}>
//               Welcome to the HR panel, {user?.full_name}!
//             </p>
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
//                     padding: "1.5rem",
//                     borderRadius: "12px",
//                     boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
//                     transition: "transform 0.2s, box-shadow 0.2s",
//                     cursor: "pointer",
//                   }}
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.transform = "translateY(-4px)";
//                     e.currentTarget.style.boxShadow =
//                       "0 8px 24px rgba(0,0,0,0.12)";
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.transform = "translateY(0)";
//                     e.currentTarget.style.boxShadow =
//                       "0 2px 12px rgba(0,0,0,0.08)";
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "1rem",
//                     }}
//                   >
//                     <span style={{ fontSize: "40px" }}>{link.icon}</span>
//                     <div>
//                       <h3
//                         style={{
//                           fontSize: "18px",
//                           fontWeight: "600",
//                           color: "#1a1a2e",
//                           marginBottom: "0.25rem",
//                         }}
//                       >
//                         {link.label}
//                       </h3>
//                       <p style={{ fontSize: "14px", color: "#666" }}>
//                         {link.desc}
//                       </p>
//                     </div>
//                   </div>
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

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";

export default function HRDashboard() {
  const { user } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (user && user.role !== "hr") {
      router.push("/dashboard");
    }
  }, [user, router]);

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ color: "#333", marginBottom: "0.5rem" }}>
            HR Dashboard
          </h1>
          <p style={{ color: "#666" }}>Welcome back, {user?.full_name}!</p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
          }}
        >
          <DashboardCard
            title="Employee Management"
            description="Manage employee records"
            href="/hr/employees"
            icon="👥"
            color="#007bff"
          />
          <DashboardCard
            title="Leave Requests"
            description="Review and approve leaves"
            href="/hr/leaves"
            icon="📝"
            color="#28a745"
          />
          <DashboardCard
            title="Attendance"
            description="Track employee attendance"
            href="/hr/attendance"
            icon="📊"
            color="#ffc107"
          />
        </div>
      </div>
    </div>
  );
}
