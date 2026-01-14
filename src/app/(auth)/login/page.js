// // "use client";

// // import { useState, useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import { useDispatch, useSelector } from "react-redux";
// // import { loginUser, clearError } from "@/lib/features/authSlice";
// // import Link from "next/link";

// // export default function LoginPage() {
// //   const [formData, setFormData] = useState({
// //     email: "",
// //     password: "",
// //   });

// //   const dispatch = useDispatch();
// //   const router = useRouter();
// //   const { loading, error, isAuthenticated, user } = useSelector(
// //     (state) => state.auth
// //   );

// //   useEffect(() => {
// //     if (isAuthenticated && user) {
// //       // Role-based redirect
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
// //         default:
// //           router.push("/dashboard");
// //       }
// //     }
// //   }, [isAuthenticated, user, router]);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     dispatch(clearError());
// //     dispatch(loginUser(formData));
// //   };

// //   return (
// //     <div
// //       style={{
// //         minHeight: "100vh",
// //         display: "flex",
// //         alignItems: "center",
// //         justifyContent: "center",
// //         background: "#f5f5f5",
// //       }}
// //     >
// //       <div
// //         style={{
// //           background: "white",
// //           padding: "2rem",
// //           borderRadius: "8px",
// //           boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
// //           width: "100%",
// //           maxWidth: "400px",
// //         }}
// //       >
// //         <h1
// //           style={{
// //             fontSize: "24px",
// //             fontWeight: "bold",
// //             marginBottom: "1.5rem",
// //             textAlign: "center",
// //           }}
// //           className="text-black"
// //         >
// //           Login
// //         </h1>

// //         <form onSubmit={handleSubmit}>
// //           <div style={{ marginBottom: "1rem" }}>
// //             <label
// //               style={{
// //                 display: "block",
// //                 marginBottom: "0.5rem",
// //                 fontWeight: "500",
// //                 color: "black",
// //               }}
// //             >
// //               Email
// //             </label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               required
// //               style={{
// //                 width: "100%",
// //                 padding: "0.75rem",
// //                 border: "1px solid #ddd",
// //                 borderRadius: "4px",
// //                 fontSize: "14px",
// //               }}
// //             />
// //           </div>

// //           <div style={{ marginBottom: "1.5rem" }}>
// //             <label
// //               style={{
// //                 display: "block",
// //                 marginBottom: "0.5rem",
// //                 fontWeight: "500",
// //                 color: "black",
// //               }}
// //             >
// //               Password
// //             </label>
// //             <input
// //               type="password"
// //               name="password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               required
// //               style={{
// //                 width: "100%",
// //                 padding: "0.75rem",
// //                 border: "1px solid #ddd",
// //                 borderRadius: "4px",
// //                 fontSize: "14px",
// //               }}
// //             />
// //           </div>

// //           {error && (
// //             <div
// //               style={{
// //                 padding: "0.75rem",
// //                 background: "#fee",
// //                 color: "#c00",
// //                 borderRadius: "4px",
// //                 marginBottom: "1rem",
// //                 fontSize: "14px",
// //               }}
// //             >
// //               {error.message || "Login failed"}
// //             </div>
// //           )}

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             style={{
// //               width: "100%",
// //               padding: "0.75rem",
// //               background: loading ? "#999" : "#007bff",
// //               color: "white",
// //               border: "none",
// //               borderRadius: "4px",
// //               fontSize: "16px",
// //               fontWeight: "500",
// //               cursor: loading ? "not-allowed" : "pointer",
// //             }}
// //           >
// //             {loading ? "Logging in..." : "Login"}
// //           </button>
// //         </form>

// //         <p
// //           style={{
// //             marginTop: "1.5rem",
// //             textAlign: "center",
// //             fontSize: "14px",
// //             color: "black",
// //           }}
// //         >
// //           Dont have an account?{" "}
// //           <Link
// //             href="/register"
// //             style={{ color: "#007bff", textDecoration: "none" }}
// //           >
// //             Register here
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser, clearError } from "@/lib/features/authSlice";
// import Link from "next/link";
// import Alert from "@/components/Alert";

// export default function LoginPage() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { loading, error, isAuthenticated, user } = useSelector(
//     (state) => state.auth
//   );

//   useEffect(() => {
//     if (isAuthenticated && user) {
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
//           router.push("/dashboard");
//       }
//     }
//   }, [isAuthenticated, user, router]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     dispatch(clearError());
//     dispatch(loginUser(formData));
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//         padding: "1rem",
//       }}
//     >
//       <div
//         style={{
//           background: "white",
//           padding: "2.5rem",
//           borderRadius: "16px",
//           boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
//           width: "100%",
//           maxWidth: "420px",
//         }}
//       >
//         <div style={{ textAlign: "center", marginBottom: "2rem" }}>
//           <h1
//             style={{
//               fontSize: "28px",
//               fontWeight: "bold",
//               color: "#1a1a2e",
//               marginBottom: "0.5rem",
//             }}
//           >
//             Welcome Back
//           </h1>
//           <p style={{ color: "#666", fontSize: "14px" }}>
//             Sign in to your HRMS account
//           </p>
//         </div>

//         {error && (
//           <Alert
//             type="error"
//             message={error.message || "Login failed. Please try again."}
//             onClose={() => dispatch(clearError())}
//           />
//         )}

//         <form onSubmit={handleSubmit}>
//           <div style={{ marginBottom: "1.25rem" }}>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 fontWeight: "500",
//                 color: "#333",
//                 fontSize: "14px",
//               }}
//             >
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               placeholder="Enter your email"
//               style={{
//                 width: "100%",
//                 padding: "0.875rem 1rem",
//                 border: "2px solid #e0e0e0",
//                 borderRadius: "8px",
//                 fontSize: "15px",
//                 transition: "border-color 0.2s",
//                 outline: "none",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#667eea")}
//               onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
//             />
//           </div>

//           <div style={{ marginBottom: "1.5rem" }}>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 fontWeight: "500",
//                 color: "#333",
//                 fontSize: "14px",
//               }}
//             >
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               placeholder="Enter your password"
//               style={{
//                 width: "100%",
//                 padding: "0.875rem 1rem",
//                 border: "2px solid #e0e0e0",
//                 borderRadius: "8px",
//                 fontSize: "15px",
//                 transition: "border-color 0.2s",
//                 outline: "none",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#667eea")}
//               onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: "100%",
//               padding: "0.95rem",
//               background: loading
//                 ? "#999"
//                 : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//               color: "white",
//               border: "none",
//               borderRadius: "8px",
//               fontSize: "16px",
//               fontWeight: "600",
//               cursor: loading ? "not-allowed" : "pointer",
//               transition: "transform 0.2s, box-shadow 0.2s",
//             }}
//             onMouseOver={(e) => {
//               if (!loading) {
//                 e.target.style.transform = "translateY(-2px)";
//                 e.target.style.boxShadow =
//                   "0 5px 20px rgba(102, 126, 234, 0.4)";
//               }
//             }}
//             onMouseOut={(e) => {
//               e.target.style.transform = "translateY(0)";
//               e.target.style.boxShadow = "none";
//             }}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>

//         <p
//           style={{
//             marginTop: "1.5rem",
//             textAlign: "center",
//             fontSize: "14px",
//             color: "#666",
//           }}
//         >
//           Dont have an account?{" "}
//           <Link
//             href="/register"
//             style={{
//               color: "#667eea",
//               fontWeight: "600",
//               textDecoration: "none",
//             }}
//           >
//             Register here
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser, clearError } from "@/lib/features/authSlice";
// import Link from "next/link";

// export default function LoginPage() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [showPassword, setShowPassword] = useState(false);

//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { loading, error, isAuthenticated, user } = useSelector(
//     (state) => state.auth
//   );

//   useEffect(() => {
//     if (isAuthenticated && user) {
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
//           router.push("/dashboard");
//       }
//     }
//   }, [isAuthenticated, user, router]);

//   useEffect(() => {
//     dispatch(clearError());
//   }, [dispatch]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     dispatch(loginUser(formData));
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//       }}
//     >
//       <div
//         style={{
//           background: "white",
//           padding: "2.5rem",
//           borderRadius: "12px",
//           boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
//           width: "100%",
//           maxWidth: "420px",
//         }}
//       >
//         <h1
//           style={{
//             fontSize: "28px",
//             fontWeight: "bold",
//             marginBottom: "0.5rem",
//             textAlign: "center",
//             color: "#333",
//           }}
//         >
//           Welcome Back
//         </h1>
//         <p
//           style={{
//             textAlign: "center",
//             color: "#666",
//             marginBottom: "2rem",
//           }}
//         >
//           Sign in to your account
//         </p>

//         <form onSubmit={handleSubmit}>
//           <div style={{ marginBottom: "1.25rem" }}>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 fontWeight: "500",
//                 color: "#333",
//                 fontSize: "14px",
//               }}
//             >
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               placeholder="Enter your email"
//               style={{
//                 width: "100%",
//                 padding: "0.875rem",
//                 border: "1px solid #ddd",
//                 borderRadius: "8px",
//                 fontSize: "14px",
//                 outline: "none",
//                 transition: "border-color 0.2s",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#667eea")}
//               onBlur={(e) => (e.target.style.borderColor = "#ddd")}
//             />
//           </div>

//           <div style={{ marginBottom: "1.5rem" }}>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 fontWeight: "500",
//                 color: "#333",
//                 fontSize: "14px",
//               }}
//             >
//               Password
//             </label>
//             <div style={{ position: "relative" }}>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//                 placeholder="Enter your password"
//                 style={{
//                   width: "100%",
//                   padding: "0.875rem",
//                   paddingRight: "3rem",
//                   border: "1px solid #ddd",
//                   borderRadius: "8px",
//                   fontSize: "14px",
//                   outline: "none",
//                 }}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 style={{
//                   position: "absolute",
//                   right: "12px",
//                   top: "50%",
//                   transform: "translateY(-50%)",
//                   background: "none",
//                   border: "none",
//                   cursor: "pointer",
//                   color: "#666",
//                   fontSize: "14px",
//                 }}
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           {error && (
//             <div
//               style={{
//                 padding: "0.875rem",
//                 background: "#fee2e2",
//                 color: "#dc2626",
//                 borderRadius: "8px",
//                 marginBottom: "1rem",
//                 fontSize: "14px",
//                 textAlign: "center",
//               }}
//             >
//               {error.message || "Login failed. Please try again."}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: "100%",
//               padding: "0.875rem",
//               background: loading
//                 ? "#9ca3af"
//                 : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//               color: "white",
//               border: "none",
//               borderRadius: "8px",
//               fontSize: "16px",
//               fontWeight: "600",
//               cursor: loading ? "not-allowed" : "pointer",
//               transition: "transform 0.2s",
//             }}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>

//         <p
//           style={{
//             marginTop: "1.5rem",
//             textAlign: "center",
//             fontSize: "14px",
//             color: "#666",
//           }}
//         >
//           Don&apos;t have an account?{" "}
//           <Link
//             href="/register"
//             style={{ color: "#667eea", fontWeight: "500" }}
//           >
//             Create one
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, clearError } from "@/lib/features/authSlice";
import Link from "next/link";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loading, error, isAuthenticated, user, initialized } = useSelector(
    (state) => state.auth
  );

  // Redirect after successful login
  useEffect(() => {
    if (initialized && isAuthenticated && user) {
      const redirectUrl = searchParams.get("redirect");

      if (redirectUrl && !redirectUrl.includes("login")) {
        router.replace(redirectUrl);
      } else {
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
            router.replace("/dashboard");
        }
      }
    }
  }, [initialized, isAuthenticated, user, router, searchParams]);

  // Clear errors on mount
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) dispatch(clearError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    dispatch(loginUser(formData));
  };

  // If already authenticated, show loading (will redirect)
  if (isAuthenticated && user) {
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
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "2.5rem",
          borderRadius: "12px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: "0.5rem",
            textAlign: "center",
            color: "#333",
          }}
        >
          Welcome Back
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "2rem",
          }}
        >
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
                color: "#333",
                fontSize: "14px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "0.875rem",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "14px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
                color: "#333",
                fontSize: "14px",
              }}
            >
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                style={{
                  width: "100%",
                  padding: "0.875rem",
                  paddingRight: "3rem",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  fontSize: "14px",
                  outline: "none",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#666",
                  fontSize: "14px",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div
              style={{
                padding: "0.875rem",
                background: "#fee2e2",
                color: "#dc2626",
                borderRadius: "8px",
                marginBottom: "1rem",
                fontSize: "14px",
                textAlign: "center",
              }}
            >
              {error.message || "Login failed. Please try again."}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.875rem",
              background: loading
                ? "#9ca3af"
                : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p
          style={{
            marginTop: "1.5rem",
            textAlign: "center",
            fontSize: "14px",
            color: "#666",
          }}
        >
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            style={{ color: "#667eea", fontWeight: "500" }}
          >
            Create one
          </Link>
        </p>

        {/* Demo credentials */}
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#f8f9fa",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#666",
          }}
        >
          <p style={{ fontWeight: "600", marginBottom: "0.5rem" }}>
            Demo Credentials:
          </p>
          <p>Admin: admin@company.com</p>
          <p>HR: hr@company.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  );
}
