// // "use client";

// // import { useState, useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import { useDispatch, useSelector } from "react-redux";
// // import { registerUser, clearError } from "@/lib/features/authSlice";
// // import Link from "next/link";

// // export default function RegisterPage() {
// //   const [formData, setFormData] = useState({
// //     full_name: "",
// //     email: "",
// //     password: "",
// //     confirmPassword: "",
// //   });

// //   const dispatch = useDispatch();
// //   const router = useRouter();
// //   const { loading, error, isAuthenticated } = useSelector(
// //     (state) => state.auth
// //   );

// //   useEffect(() => {
// //     if (isAuthenticated) {
// //       router.push("/dashboard");
// //     }
// //   }, [isAuthenticated, router]);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     console.log("fo", formData);

// //     if (formData.password !== formData.confirmPassword) {
// //       alert("Passwords do not match");
// //       return;
// //     }

// //     dispatch(clearError());
// //     const { confirmPassword, ...userData } = formData;
// //     dispatch(registerUser(userData));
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
// //             color: "black",
// //           }}
// //         >
// //           Register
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
// //               Full Name
// //             </label>
// //             <input
// //               type="text"
// //               name="full_name"
// //               value={formData.full_name}
// //               onChange={handleChange}
// //               required
// //               style={{
// //                 width: "100%",
// //                 padding: "0.75rem",
// //                 border: "1px solid #ddd",
// //                 borderRadius: "4px",
// //                 color: "black",
// //                 fontSize: "14px",
// //               }}
// //             />
// //           </div>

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
// //                 color: "black",
// //               }}
// //             />
// //           </div>

// //           <div style={{ marginBottom: "1rem" }}>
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
// //                 color: "black",
// //                 fontSize: "14px",
// //               }}
// //             />
// //           </div>

// //           <div style={{ marginBottom: "1.5rem" }}>
// //             <label
// //               style={{
// //                 display: "block",
// //                 marginBottom: "0.5rem",
// //                 color: "black",
// //                 fontWeight: "500",
// //               }}
// //             >
// //               Confirm Password
// //             </label>
// //             <input
// //               type="password"
// //               name="confirmPassword"
// //               value={formData.confirmPassword}
// //               onChange={handleChange}
// //               required
// //               style={{
// //                 width: "100%",
// //                 padding: "0.75rem",
// //                 border: "1px solid #ddd",
// //                 borderRadius: "4px",
// //                 fontSize: "14px",
// //                 color: "black",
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
// //               {error.message || "Registration failed"}
// //             </div>
// //           )}

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             style={{
// //               width: "100%",
// //               padding: "0.75rem",
// //               background: loading ? "#999" : "#28a745",
// //               color: "white",
// //               border: "none",
// //               borderRadius: "4px",
// //               fontSize: "16px",
// //               fontWeight: "500",
// //               cursor: loading ? "not-allowed" : "pointer",
// //             }}
// //           >
// //             {loading ? "Registering..." : "Register"}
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
// //           Already have an account?{" "}
// //           <Link
// //             href="/login"
// //             style={{ color: "#007bff", textDecoration: "none" }}
// //           >
// //             Login here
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
// import { registerUser, clearError } from "@/lib/features/authSlice";
// import Link from "next/link";
// import Alert from "@/components/Alert";

// export default function RegisterPage() {
//   const [formData, setFormData] = useState({
//     full_name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const [validationError, setValidationError] = useState("");

//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { loading, error, isAuthenticated } = useSelector(
//     (state) => state.auth
//   );

//   useEffect(() => {
//     if (isAuthenticated) {
//       router.push("/dashboard");
//     }
//   }, [isAuthenticated, router]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setValidationError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       setValidationError("Passwords do not match");
//       return;
//     }

//     if (formData.password.length < 6) {
//       setValidationError("Password must be at least 6 characters");
//       return;
//     }

//     dispatch(clearError());
//     const { confirmPassword, ...userData } = formData;
//     dispatch(registerUser(userData));
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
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
//             Create Account
//           </h1>
//           <p style={{ color: "#666", fontSize: "14px" }}>Join HRMS today</p>
//         </div>

//         {(error || validationError) && (
//           <Alert
//             type="error"
//             message={validationError || error?.message || "Registration failed"}
//             onClose={() => {
//               dispatch(clearError());
//               setValidationError("");
//             }}
//           />
//         )}

//         <form onSubmit={handleSubmit}>
//           <div style={{ marginBottom: "1rem" }}>
//             <label
//               style={{
//                 display: "block",
//                 marginBottom: "0.5rem",
//                 fontWeight: "500",
//                 color: "#333",
//                 fontSize: "14px",
//               }}
//             >
//               Full Name
//             </label>
//             <input
//               type="text"
//               name="full_name"
//               value={formData.full_name}
//               onChange={handleChange}
//               required
//               placeholder="Enter your full name"
//               style={{
//                 width: "100%",
//                 padding: "0.875rem 1rem",
//                 border: "2px solid #e0e0e0",
//                 borderRadius: "8px",
//                 fontSize: "15px",
//                 outline: "none",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#11998e")}
//               onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
//             />
//           </div>

//           <div style={{ marginBottom: "1rem" }}>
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
//                 outline: "none",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#11998e")}
//               onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
//             />
//           </div>

//           <div style={{ marginBottom: "1rem" }}>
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
//               placeholder="Create a password"
//               style={{
//                 width: "100%",
//                 padding: "0.875rem 1rem",
//                 border: "2px solid #e0e0e0",
//                 borderRadius: "8px",
//                 fontSize: "15px",
//                 outline: "none",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#11998e")}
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
//               Confirm Password
//             </label>
//             <input
//               type="password"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               required
//               placeholder="Confirm your password"
//               style={{
//                 width: "100%",
//                 padding: "0.875rem 1rem",
//                 border: "2px solid #e0e0e0",
//                 borderRadius: "8px",
//                 fontSize: "15px",
//                 outline: "none",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#11998e")}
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
//                 : "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
//               color: "white",
//               border: "none",
//               borderRadius: "8px",
//               fontSize: "16px",
//               fontWeight: "600",
//               cursor: loading ? "not-allowed" : "pointer",
//             }}
//           >
//             {loading ? "Creating Account..." : "Create Account"}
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
//           Already have an account?{" "}
//           <Link
//             href="/login"
//             style={{
//               color: "#11998e",
//               fontWeight: "600",
//               textDecoration: "none",
//             }}
//           >
//             Sign in
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, clearError } from "@/lib/features/authSlice";
import Link from "next/link";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");

  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setFormError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setFormError("Password must be at least 6 characters");
      return;
    }

    const { confirmPassword, ...userData } = formData;
    dispatch(registerUser(userData));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "1rem",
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
          Create Account
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "2rem",
          }}
        >
          Join our HR Management System
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
                color: "#333",
                fontSize: "14px",
              }}
            >
              Full Name
            </label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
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

          <div style={{ marginBottom: "1rem" }}>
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

          <div style={{ marginBottom: "1rem" }}>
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
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Create a password"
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
                color: "#333",
                fontWeight: "500",
                fontSize: "14px",
              }}
            >
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm your password"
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

          {(formError || error) && (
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
              {formError || error?.message || "Registration failed"}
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
            {loading ? "Creating account..." : "Create Account"}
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
          Already have an account?{" "}
          <Link href="/login" style={{ color: "#667eea", fontWeight: "500" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
