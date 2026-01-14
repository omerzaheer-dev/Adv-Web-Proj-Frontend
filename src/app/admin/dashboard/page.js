// // "use client";

// // import { useSelector } from "react-redux";
// // import Navbar from "@/components/Navbar";
// // import { useRouter } from "next/navigation";
// // import { useEffect } from "react";

// // export default function AdminDashboard() {
// //   const { user } = useSelector((state) => state.auth);
// //   const router = useRouter();

// //   useEffect(() => {
// //     if (user && user.role !== "admin") {
// //       router.push("/dashboard");
// //     }
// //   }, [user, router]);

// //   return (
// //     <div>
// //       <Navbar />
// //       <div style={{ padding: "2rem" }}>
// //         <h1>Admin Dashboard</h1>
// //         <p>Welcome to the admin panel, {user?.full_name}!</p>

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
// //             <h3>Manage Users</h3>
// //             <p>View and manage all system users</p>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "8px",
// //               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <h3>Departments</h3>
// //             <p>Manage departments and assignments</p>
// //           </div>
// //           <div
// //             style={{
// //               background: "#fff",
// //               padding: "1.5rem",
// //               borderRadius: "8px",
// //               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
// //             }}
// //           >
// //             <h3>Reports</h3>
// //             <p>View system-wide reports</p>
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

// export default function AdminDashboard() {
//   const { user } = useSelector((state) => state.auth);

//   const stats = [
//     { label: "Total Employees", value: "156", icon: "👥", color: "#3498db" },
//     { label: "Present Today", value: "142", icon: "✅", color: "#27ae60" },
//     { label: "On Leave", value: "8", icon: "📅", color: "#e74c3c" },
//     { label: "Pending Requests", value: "12", icon: "⏳", color: "#f39c12" },
//   ];

//   const quickLinks = [
//     {
//       href: "/admin/employees",
//       label: "Manage Employees",
//       icon: "👤",
//       desc: "Add, edit, or remove employees",
//     },
//     {
//       href: "/admin/attendance",
//       label: "View Attendance",
//       icon: "📊",
//       desc: "Track employee attendance",
//     },
//     {
//       href: "/hr/leaves",
//       label: "Leave Requests",
//       icon: "📝",
//       desc: "Approve or reject leave requests",
//     },
//   ];

//   return (
//     <ProtectedRoute allowedRoles={["admin"]}>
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
//               Admin Dashboard
//             </h1>
//             <p style={{ color: "#666" }}>Welcome back, {user?.full_name}!</p>
//           </div>

//           {/* Stats Grid */}
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
//               gap: "1.5rem",
//               marginBottom: "2rem",
//             }}
//           >
//             {stats.map((stat, index) => (
//               <div
//                 key={index}
//                 style={{
//                   background: "white",
//                   padding: "1.5rem",
//                   borderRadius: "12px",
//                   boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
//                   borderLeft: `4px solid ${stat.color}`,
//                 }}
//               >
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                   }}
//                 >
//                   <div>
//                     <p
//                       style={{
//                         color: "#666",
//                         fontSize: "14px",
//                         marginBottom: "0.5rem",
//                       }}
//                     >
//                       {stat.label}
//                     </p>
//                     <h3
//                       style={{
//                         fontSize: "28px",
//                         fontWeight: "bold",
//                         color: "#1a1a2e",
//                       }}
//                     >
//                       {stat.value}
//                     </h3>
//                   </div>
//                   <span style={{ fontSize: "32px" }}>{stat.icon}</span>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Quick Links */}
//           <h2
//             style={{ fontSize: "20px", color: "#1a1a2e", marginBottom: "1rem" }}
//           >
//             Quick Actions
//           </h2>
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
//                     <span style={{ fontSize: "32px" }}>{link.icon}</span>
//                     <div>
//                       <h3
//                         style={{
//                           fontSize: "16px",
//                           fontWeight: "600",
//                           color: "#1a1a2e",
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

// "use client";

// import { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import { useRouter } from "next/navigation";
// import Navbar from "@/components/Navbar";
// import DashboardCard from "@/components/DashboardCard";
// import { employeeAPI } from "@/lib/api/employee";
// import { attendanceAPI } from "@/lib/api/attendance";
// import { leaveAPI } from "@/lib/api/leave";

// export default function AdminDashboard() {
//   const { user } = useSelector((state) => state.auth);
//   const router = useRouter();
//   const [stats, setStats] = useState({
//     totalEmployees: 0,
//     presentToday: 0,
//     pendingLeaves: 0,
//   });

//   useEffect(() => {
//     if (user && user.role !== "admin") {
//       router.push("/dashboard");
//     }
//   }, [user, router]);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       const [employeesRes, attendanceRes, leavesRes] = await Promise.all([
//         employeeAPI.getEmployees({ limit: 1 }),
//         attendanceAPI.getAllAttendance({
//           from: new Date().toISOString().split("T")[0],
//         }),
//         leaveAPI.getAllLeaves({ status: "Pending" }),
//       ]);

//       setStats({
//         totalEmployees: employeesRes.data?.meta?.total || 0,
//         presentToday: attendanceRes.data?.attendance?.length || 0,
//         pendingLeaves:
//           leavesRes.data?.leaves?.filter((l) => l.status === "Pending")
//             .length || 0,
//       });
//     } catch (error) {
//       console.error("Error fetching stats:", error);
//     }
//   };

//   return (
//     <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
//       <Navbar />
//       <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
//         <div style={{ marginBottom: "2rem" }}>
//           <h1 style={{ color: "#333", marginBottom: "0.5rem" }}>
//             Admin Dashboard
//           </h1>
//           <p style={{ color: "#666" }}>
//             Welcome back, {user?.full_name}! Here&apos;s your overview.
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//             gap: "1rem",
//             marginBottom: "2rem",
//           }}
//         >
//           <div
//             style={{
//               background: "#fff",
//               padding: "1.5rem",
//               borderRadius: "12px",
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//             }}
//           >
//             <p style={{ color: "#666", fontSize: "14px" }}>Total Employees</p>
//             <h2 style={{ color: "#333", fontSize: "32px", margin: "0.5rem 0" }}>
//               {stats.totalEmployees}
//             </h2>
//           </div>
//           <div
//             style={{
//               background: "#fff",
//               padding: "1.5rem",
//               borderRadius: "12px",
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//             }}
//           >
//             <p style={{ color: "#666", fontSize: "14px" }}>Present Today</p>
//             <h2
//               style={{ color: "#28a745", fontSize: "32px", margin: "0.5rem 0" }}
//             >
//               {stats.presentToday}
//             </h2>
//           </div>
//           <div
//             style={{
//               background: "#fff",
//               padding: "1.5rem",
//               borderRadius: "12px",
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//             }}
//           >
//             <p style={{ color: "#666", fontSize: "14px" }}>Pending Leaves</p>
//             <h2
//               style={{ color: "#ffc107", fontSize: "32px", margin: "0.5rem 0" }}
//             >
//               {stats.pendingLeaves}
//             </h2>
//           </div>
//         </div>

//         {/* Quick Actions */}
//         <h2 style={{ color: "#333", marginBottom: "1rem" }}>Quick Actions</h2>
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//             gap: "1rem",
//           }}
//         >
//           <DashboardCard
//             title="Manage Employees"
//             description="View, add, and manage employee records"
//             href="/admin/employees"
//             icon="👥"
//             color="#007bff"
//           />
//           <DashboardCard
//             title="View Attendance"
//             description="Track employee attendance records"
//             href="/admin/attendance"
//             icon="📊"
//             color="#28a745"
//           />
//           <DashboardCard
//             title="Leave Requests"
//             description="Review and approve leave applications"
//             href="/admin/leaves"
//             icon="📝"
//             color="#ffc107"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";
import { employeeAPI } from "@/lib/api/employee";
import { attendanceAPI } from "@/lib/api/attendance";
import { leaveAPI } from "@/lib/api/leave";

export default function AdminDashboard() {
  const { user, isAuthenticated, initialized } = useSelector(
    (state) => state.auth
  );
  const router = useRouter();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    pendingLeaves: 0,
  });
  const [loading, setLoading] = useState(true);

  // Role check - only redirect after fully initialized
  useEffect(() => {
    if (initialized && isAuthenticated && user) {
      if (user.role !== "admin") {
        // Redirect non-admin users to their dashboard
        const redirectPath =
          user.role === "hr" ? "/hr/dashboard" : "/employee/dashboard";
        router.replace(redirectPath);
      }
    }
  }, [initialized, isAuthenticated, user, router]);

  // Fetch stats only when authenticated as admin
  useEffect(() => {
    if (initialized && isAuthenticated && user?.role === "admin") {
      fetchStats();
    }
  }, [initialized, isAuthenticated, user]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const [employeesRes, attendanceRes, leavesRes] = await Promise.all([
        employeeAPI
          .getEmployees({ limit: 1 })
          .catch(() => ({ data: { meta: { total: 0 } } })),
        attendanceAPI
          .getAllAttendance({
            from: new Date().toISOString().split("T")[0],
          })
          .catch(() => ({ data: { attendance: [] } })),
        leaveAPI.getAllLeaves({}).catch(() => ({ data: { leaves: [] } })),
      ]);

      setStats({
        totalEmployees: employeesRes.data?.meta?.total || 0,
        presentToday: attendanceRes.data?.attendance?.length || 0,
        pendingLeaves:
          leavesRes.data?.leaves?.filter((l) => l.status === "Pending")
            .length || 0,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  // Show loading while initializing
  if (!initialized || !isAuthenticated || !user) {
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

  // Don't render if not admin (will redirect)
  if (user.role !== "admin") {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p>Redirecting...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ color: "#333", marginBottom: "0.5rem" }}>
            Admin Dashboard
          </h1>
          <p style={{ color: "#666" }}>
            Welcome back, {user?.full_name}! Here&apos;s your overview.
          </p>
        </div>

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <StatCard
            title="Total Employees"
            value={loading ? "..." : stats.totalEmployees}
            color="#333"
          />
          <StatCard
            title="Present Today"
            value={loading ? "..." : stats.presentToday}
            color="#28a745"
          />
          <StatCard
            title="Pending Leaves"
            value={loading ? "..." : stats.pendingLeaves}
            color="#ffc107"
          />
        </div>

        {/* Quick Actions */}
        <h2 style={{ color: "#333", marginBottom: "1rem" }}>Quick Actions</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
          }}
        >
          <DashboardCard
            title="Manage Employees"
            description="View, add, and manage employee records"
            href="/admin/employees"
            icon="👥"
            color="#007bff"
          />
          <DashboardCard
            title="View Attendance"
            description="Track employee attendance records"
            href="/admin/attendance"
            icon="📊"
            color="#28a745"
          />
          <DashboardCard
            title="Leave Requests"
            description="Review and approve leave applications"
            href="/admin/leaves"
            icon="📝"
            color="#ffc107"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "1.5rem",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <p style={{ color: "#666", fontSize: "14px" }}>{title}</p>
      <h2 style={{ color, fontSize: "32px", margin: "0.5rem 0" }}>{value}</h2>
    </div>
  );
}
