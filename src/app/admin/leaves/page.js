"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllLeaves,
  approveLeave,
  rejectLeave,
  clearError,
  clearSuccess,
} from "@/lib/features/leaveSlice";
import Navbar from "@/components/Navbar";
import Alert from "@/components/Alert";

export default function AdminLeavesPage() {
  const dispatch = useDispatch();
  const { leaves, loading, error, success } = useSelector(
    (state) => state.leave
  );
  const { isAuthenticated, initialized } = useSelector((state) => state.auth);

  useEffect(() => {
    if (initialized && isAuthenticated) {
      dispatch(fetchAllLeaves());
    }
  }, [dispatch, initialized, isAuthenticated]);

  // Clear success after 3 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => dispatch(clearSuccess()), 3000);
      return () => clearTimeout(timer);
    }
  }, [success, dispatch]);

  const handleApprove = async (id) => {
    await dispatch(approveLeave(id));
  };

  const handleReject = async (id) => {
    await dispatch(rejectLeave(id));
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return { bg: "#e8f5e9", color: "#2e7d32" };
      case "Rejected":
        return { bg: "#ffebee", color: "#c62828" };
      default:
        return { bg: "#fff3e0", color: "#ef6c00" };
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const calculateDays = (from, to) => {
    const diffTime = Math.abs(new Date(to) - new Date(from));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  // Loading state
  if (!initialized || !isAuthenticated) {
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

  // Stats
  const pendingCount = (leaves || []).filter(
    (l) => l.status === "Pending"
  ).length;
  const approvedCount = (leaves || []).filter(
    (l) => l.status === "Approved"
  ).length;
  const rejectedCount = (leaves || []).filter(
    (l) => l.status === "Rejected"
  ).length;

  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "28px",
              color: "#1a1a2e",
              marginBottom: "0.5rem",
            }}
          >
            📝 Leave Requests
          </h1>
          <p style={{ color: "#666" }}>
            Manage and approve employee leave requests
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <Alert
            type="error"
            message={error.message || "An error occurred"}
            onClose={() => dispatch(clearError())}
          />
        )}
        {success && (
          <Alert
            type="success"
            message={success}
            onClose={() => dispatch(clearSuccess())}
          />
        )}

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <StatCard title="Pending" value={pendingCount} color="#ef6c00" />
          <StatCard title="Approved" value={approvedCount} color="#2e7d32" />
          <StatCard title="Rejected" value={rejectedCount} color="#c62828" />
          <StatCard title="Total" value={leaves?.length || 0} color="#667eea" />
        </div>

        {/* Table */}
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#f8f9fa" }}>
              <tr>
                <th style={tableHeaderStyle}>Employee</th>
                <th style={tableHeaderStyle}>Duration</th>
                <th style={tableHeaderStyle}>Days</th>
                <th style={tableHeaderStyle}>Reason</th>
                <th style={tableHeaderStyle}>Status</th>
                <th style={{ ...tableHeaderStyle, textAlign: "center" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    style={{
                      padding: "3rem",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    Loading leave requests...
                  </td>
                </tr>
              ) : (leaves || []).length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    style={{
                      padding: "3rem",
                      textAlign: "center",
                      color: "#666",
                    }}
                  >
                    No leave requests found
                  </td>
                </tr>
              ) : (
                (leaves || []).map((leave) => {
                  const statusStyle = getStatusStyle(leave.status);
                  const days = calculateDays(leave.from, leave.to);

                  return (
                    <tr
                      key={leave._id}
                      style={{ borderBottom: "1px solid #eee" }}
                    >
                      <td style={{ padding: "1rem" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                          }}
                        >
                          <div
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "white",
                              fontWeight: "600",
                            }}
                          >
                            {leave.employee?.full_name
                              ?.charAt(0)
                              .toUpperCase() || "?"}
                          </div>
                          <div>
                            <div
                              style={{ fontWeight: "500", color: "#1a1a2e" }}
                            >
                              {leave.employee?.full_name || "Unknown"}
                            </div>
                            <div style={{ fontSize: "12px", color: "#666" }}>
                              {leave.employee?.email || ""}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <div style={{ fontWeight: "500" }}>
                          {formatDate(leave.from)}
                        </div>
                        <div style={{ fontSize: "12px", color: "#666" }}>
                          to {formatDate(leave.to)}
                        </div>
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <span
                          style={{
                            background: "#e3f2fd",
                            color: "#1565c0",
                            padding: "0.25rem 0.5rem",
                            borderRadius: "4px",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          {days} {days === 1 ? "day" : "days"}
                        </span>
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          color: "#666",
                          maxWidth: "250px",
                        }}
                      >
                        <div
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                          title={leave.reason}
                        >
                          {leave.reason}
                        </div>
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <span
                          style={{
                            padding: "0.35rem 0.75rem",
                            background: statusStyle.bg,
                            color: statusStyle.color,
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          {leave.status}
                        </span>
                      </td>
                      <td style={{ padding: "1rem", textAlign: "center" }}>
                        {leave.status === "Pending" ? (
                          <div
                            style={{
                              display: "flex",
                              gap: "0.5rem",
                              justifyContent: "center",
                            }}
                          >
                            <button
                              onClick={() => handleApprove(leave._id)}
                              disabled={loading}
                              style={{
                                padding: "0.5rem 1rem",
                                background: "#27ae60",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontSize: "12px",
                                fontWeight: "500",
                              }}
                            >
                              ✓ Approve
                            </button>
                            <button
                              onClick={() => handleReject(leave._id)}
                              disabled={loading}
                              style={{
                                padding: "0.5rem 1rem",
                                background: "#e74c3c",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontSize: "12px",
                                fontWeight: "500",
                              }}
                            >
                              ✕ Reject
                            </button>
                          </div>
                        ) : (
                          <span style={{ color: "#999", fontSize: "12px" }}>
                            —
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "12px",
        padding: "1.25rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        borderLeft: `4px solid ${color}`,
      }}
    >
      <p style={{ color: "#666", fontSize: "13px", marginBottom: "0.5rem" }}>
        {title}
      </p>
      <p style={{ fontSize: "28px", fontWeight: "700", color, margin: 0 }}>
        {value}
      </p>
    </div>
  );
}

const tableHeaderStyle = {
  padding: "1rem",
  textAlign: "left",
  fontWeight: "600",
  color: "#1a1a2e",
  borderBottom: "2px solid #e0e0e0",
};
