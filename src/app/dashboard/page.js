// // "use client";

// // import { useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import { useSelector } from "react-redux";

// // export default function Dashboard() {
// //   const { user } = useSelector((state) => state.auth);
// //   const router = useRouter();

// //   useEffect(() => {
// //     if (user) {
// //       switch (user.role) {
// //         case "admin":
// //           router.push("/admin/dashboard");
// //           break;
// //         case "hr":
// //           router.push("/hr/dashboard");
// //           break;
// //         case "employee":
// //           router.push("/employee/dashboard");
// //           break;
// //       }
// //     }
// //   }, [user, router]);

// //   return <div>Redirecting...</div>;
// // }

// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useSelector } from "react-redux";
// import Loading from "@/components/Loading";

// export default function Dashboard() {
//   const { user, isAuthenticated } = useSelector((state) => state.auth);
//   const router = useRouter();

//   useEffect(() => {
//     if (!isAuthenticated) {
//       router.push("/login");
//       return;
//     }

//     if (user) {
//       switch (user.role) {
//         case "admin":
//           router.push("/admin/dashboard");
//           break;
//         case "hr":
//           router.push("/hr/dashboard");
//           break;
//         case "employee":
//           router.push("/employee/dashboard");
//           break;
//         default:
//           break;
//       }
//     }
//   }, [user, isAuthenticated, router]);

//   return <Loading />;
// }

// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useSelector } from "react-redux";

// export default function DashboardRedirect() {
//   const { user, isAuthenticated } = useSelector((state) => state.auth);
//   const router = useRouter();

//   useEffect(() => {
//     if (isAuthenticated && user) {
//       switch (user.role) {
//         case "admin":
//           router.replace("/admin/dashboard");
//           break;
//         case "hr":
//           router.replace("/hr/dashboard");
//           break;
//         case "employee":
//           router.replace("/employee/dashboard");
//           break;
//         default:
//           router.replace("/login");
//       }
//     } else {
//       router.replace("/login");
//     }
//   }, [user, isAuthenticated, router]);

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <p>Redirecting...</p>
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function DashboardRedirect() {
  const { user, isAuthenticated, initialized } = useSelector(
    (state) => state.auth
  );
  const router = useRouter();

  useEffect(() => {
    // Wait until auth is initialized
    if (!initialized) return;

    // If not authenticated, middleware will handle redirect to login
    if (!isAuthenticated || !user) {
      return;
    }

    // Redirect based on role
    switch (user.role) {
      case "admin":
        router.replace("/admin/dashboard");
        break;
      case "hr":
        router.replace("/hr/dashboard");
        break;
      case "employee":
        router.replace("/employee/dashboard");
        break;
      default:
        router.replace("/login");
    }
  }, [user, isAuthenticated, initialized, router]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f5f5",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "4px solid #e0e0e0",
            borderTop: "4px solid #667eea",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 1rem",
          }}
        />
        <p style={{ color: "#666" }}>Redirecting to your dashboard...</p>
      </div>
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
