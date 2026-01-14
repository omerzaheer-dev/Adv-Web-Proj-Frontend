"use client";

export default function StatusBadge({ status }) {
  const getStatusStyle = () => {
    switch (status?.toLowerCase()) {
      case "approved":
      case "present":
        return { bg: "#d4edda", color: "#155724" };
      case "rejected":
      case "absent":
        return { bg: "#f8d7da", color: "#721c24" };
      case "pending":
        return { bg: "#fff3cd", color: "#856404" };
      default:
        return { bg: "#e9ecef", color: "#495057" };
    }
  };

  const style = getStatusStyle();

  return (
    <span
      style={{
        padding: "0.25rem 0.75rem",
        background: style.bg,
        color: style.color,
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "500",
      }}
    >
      {status}
    </span>
  );
}
