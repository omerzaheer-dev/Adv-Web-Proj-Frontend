// "use client";

// import { useRouter } from "next/navigation";
// import { useDispatch, useSelector } from "react-redux";
// import { logoutUser } from "@/lib/features/authSlice";
// import Link from "next/link";

// export default function Navbar() {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { user } = useSelector((state) => state.auth);

//   const handleLogout = async () => {
//     await dispatch(logoutUser());
//     router.push("/login");
//   };

//   const getNavLinks = () => {
//     const baseLinks = [{ href: "/dashboard", label: "Dashboard" }];

//     if (user?.role === "admin") {
//       return [
//         ...baseLinks,
//         { href: "/admin/employees", label: "Employees" },
//         { href: "/admin/attendance", label: "Attendance" },
//         { href: "/hr/leaves", label: "Leaves" },
//       ];
//     }

//     if (user?.role === "hr") {
//       return [
//         ...baseLinks,
//         { href: "/admin/employees", label: "Employees" },
//         { href: "/hr/attendance", label: "Attendance" },
//         { href: "/hr/leaves", label: "Leaves" },
//       ];
//     }

//     if (user?.role === "employee") {
//       return [
//         ...baseLinks,
//         { href: "/employee/attendance", label: "Attendance" },
//         { href: "/employee/leaves", label: "Leaves" },
//       ];
//     }

//     return baseLinks;
//   };

//   return (
//     <nav
//       style={{
//         background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
//         color: "white",
//         padding: "1rem 2rem",
//         boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
//       }}
//     >
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           maxWidth: "1400px",
//           margin: "0 auto",
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
//           <Link
//             href="/dashboard"
//             style={{
//               color: "white",
//               textDecoration: "none",
//               fontSize: "22px",
//               fontWeight: "bold",
//               letterSpacing: "1px",
//             }}
//           >
//             🏢 HRMS
//           </Link>

//           <div style={{ display: "flex", gap: "1rem" }}>
//             {getNavLinks().map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 style={{
//                   color: "#e0e0e0",
//                   textDecoration: "none",
//                   padding: "0.5rem 1rem",
//                   borderRadius: "6px",
//                   fontSize: "14px",
//                   transition: "all 0.2s",
//                 }}
//                 onMouseOver={(e) => {
//                   e.target.style.background = "rgba(255,255,255,0.1)";
//                   e.target.style.color = "white";
//                 }}
//                 onMouseOut={(e) => {
//                   e.target.style.background = "transparent";
//                   e.target.style.color = "#e0e0e0";
//                 }}
//               >
//                 {link.label}
//               </Link>
//             ))}
//           </div>
//         </div>

//         <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
//           <div style={{ textAlign: "right" }}>
//             <div style={{ fontSize: "14px", fontWeight: "500" }}>
//               {user?.full_name}
//             </div>
//             <div style={{ fontSize: "12px", color: "#a0a0a0" }}>
//               {user?.email}
//             </div>
//           </div>
//           <span
//             style={{
//               background:
//                 user?.role === "admin"
//                   ? "#e74c3c"
//                   : user?.role === "hr"
//                   ? "#3498db"
//                   : "#27ae60",
//               padding: "0.35rem 0.75rem",
//               borderRadius: "20px",
//               fontSize: "11px",
//               fontWeight: "600",
//               textTransform: "uppercase",
//               letterSpacing: "0.5px",
//             }}
//           >
//             {user?.role}
//           </span>
//           <button
//             onClick={handleLogout}
//             style={{
//               background: "#dc3545",
//               color: "white",
//               border: "none",
//               padding: "0.6rem 1.2rem",
//               borderRadius: "6px",
//               cursor: "pointer",
//               fontSize: "14px",
//               fontWeight: "500",
//               transition: "background 0.2s",
//             }}
//             onMouseOver={(e) => (e.target.style.background = "#c82333")}
//             onMouseOut={(e) => (e.target.style.background = "#dc3545")}
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// }

"use client";

import { useRouter, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/lib/features/authSlice";
import Link from "next/link";

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    router.push("/login");
  };

  const getNavLinks = () => {
    const role = user?.role;

    if (role === "admin") {
      return [
        { href: "/admin/dashboard", label: "Dashboard" },
        { href: "/admin/employees", label: "Employees" },
        { href: "/admin/attendance", label: "Attendance" },
        { href: "/admin/leaves", label: "Leaves" },
      ];
    }

    if (role === "hr") {
      return [
        { href: "/hr/dashboard", label: "Dashboard" },
        { href: "/hr/employees", label: "Employees" },
        { href: "/hr/attendance", label: "Attendance" },
        { href: "/hr/leaves", label: "Leaves" },
      ];
    }

    // Employee
    return [
      { href: "/employee/dashboard", label: "Dashboard" },
      { href: "/employee/attendance", label: "My Attendance" },
      { href: "/employee/leaves", label: "My Leaves" },
    ];
  };

  const isActive = (href) => pathname === href;

  return (
    <nav
      style={{
        background: "#333",
        color: "white",
        padding: "0 2rem",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "60px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <Link
            href="/dashboard"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            HRMS
          </Link>

          <div style={{ display: "flex", gap: "1rem" }}>
            {getNavLinks().map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: isActive(link.href) ? "#007bff" : "white",
                  textDecoration: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "4px",
                  background: isActive(link.href) ? "#444" : "transparent",
                  transition: "all 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span style={{ fontSize: "14px" }}>
            Welcome, {user?.full_name || "User"}
          </span>
          <span
            style={{
              background: getRoleBadgeColor(user?.role),
              padding: "0.25rem 0.75rem",
              borderRadius: "20px",
              fontSize: "11px",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            {user?.role || "user"}
          </span>
          <button
            onClick={handleLogout}
            style={{
              background: "#dc3545",
              color: "white",
              border: "none",
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#c82333")}
            onMouseOut={(e) => (e.target.style.background = "#dc3545")}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

function getRoleBadgeColor(role) {
  switch (role) {
    case "admin":
      return "#dc3545";
    case "hr":
      return "#007bff";
    case "employee":
      return "#28a745";
    default:
      return "#6c757d";
  }
}
