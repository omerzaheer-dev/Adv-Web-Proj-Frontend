"use client";

import Link from "next/link";

export default function DashboardCard({
  title,
  description,
  href,
  icon,
  color = "#007bff",
}) {
  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      <div
        style={{
          background: "#fff",
          padding: "1.5rem",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          transition: "transform 0.2s, box-shadow 0.2s",
          cursor: "pointer",
          borderTop: `4px solid ${color}`,
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "0.5rem" }}>{icon}</div>
        <h3 style={{ color: "#333", marginBottom: "0.5rem", fontSize: "18px" }}>
          {title}
        </h3>
        <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>
          {description}
        </p>
      </div>
    </Link>
  );
}
