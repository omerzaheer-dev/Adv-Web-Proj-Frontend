"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && user) {
      switch (user.role) {
        case "admin":
          router.push("/admin/dashboard");
          break;
        case "hr":
          router.push("/hr/dashboard");
          break;
        case "employee":
          router.push("/employee/dashboard");
          break;
        default:
          router.push("/dashboard");
      }
    }
  }, [isAuthenticated, user, router]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "1rem" }}>HRMS</h1>
      <p style={{ fontSize: "20px", marginBottom: "2rem", opacity: 0.9 }}>
        Human Resource Management System
      </p>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link
          href="/login"
          style={{
            padding: "1rem 2rem",
            background: "white",
            color: "#667eea",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "16px",
            transition: "transform 0.2s",
          }}
        >
          Login
        </Link>
        <Link
          href="/register"
          style={{
            padding: "1rem 2rem",
            background: "transparent",
            color: "white",
            border: "2px solid white",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "16px",
            transition: "transform 0.2s",
          }}
        >
          Register
        </Link>
      </div>
    </div>
  );
}
