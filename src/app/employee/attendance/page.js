"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkIn,
  checkOut,
  fetchMyAttendance,
  clearError,
  clearSuccess,
} from "@/lib/features/attendanceSlice";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import Alert from "@/components/Alert";

export default function EmployeeAttendancePage() {
  const dispatch = useDispatch();
  const { records, todayAttendance, loading, error, success } = useSelector(
    (state) => state.attendance
  );
  const [actionLoading, setActionLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch attendance on mount
  useEffect(() => {
    dispatch(fetchMyAttendance());
  }, [dispatch]);

  const handleCheckIn = async () => {
    setActionLoading(true);
    try {
      await dispatch(checkIn()).unwrap();
      await dispatch(fetchMyAttendance());
    } catch (err) {
      console.error("Check-in error:", err);
    }
    setActionLoading(false);
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    try {
      await dispatch(checkOut()).unwrap();
      await dispatch(fetchMyAttendance());
    } catch (err) {
      console.error("Check-out error:", err);
    }
    setActionLoading(false);
  };

  const formatTime = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const calculateDuration = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return "—";
    const diff = new Date(checkOut) - new Date(checkIn);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  // Determine button states
  const canCheckIn = !todayAttendance || !todayAttendance.checkIn;
  const canCheckOut = todayAttendance?.checkIn && !todayAttendance?.checkOut;
  const alreadyCheckedOut =
    todayAttendance?.checkIn && todayAttendance?.checkOut;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Present":
        return { bg: "#e8f5e9", color: "#2e7d32" };
      case "Absent":
        return { bg: "#ffebee", color: "#c62828" };
      case "Leave":
        return { bg: "#fff3e0", color: "#ef6c00" };
      default:
        return { bg: "#e0e0e0", color: "#666" };
    }
  };

  return (
    <ProtectedRoute allowedRoles={["employee"]}>
      <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
        <Navbar />
        <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            style={{ fontSize: "28px", color: "#1a1a2e", marginBottom: "2rem" }}
          >
            ⏰ My Attendance
          </h1>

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

          {/* Today's Card */}
          <div
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "16px",
              padding: "2rem",
              marginBottom: "2rem",
              color: "white",
              boxShadow: "0 10px 40px rgba(102, 126, 234, 0.3)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              <div>
                <p style={{ opacity: 0.9, marginBottom: "0.5rem" }}>Today</p>
                <h2 style={{ fontSize: "24px", marginBottom: "0.5rem" }}>
                  {currentTime.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </h2>
                <p style={{ fontSize: "36px", fontWeight: "bold" }}>
                  {currentTime.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                {todayAttendance ? (
                  <div>
                    <p style={{ opacity: 0.9 }}>
                      Check In: {formatTime(todayAttendance.checkIn)}
                    </p>
                    {todayAttendance.checkOut && (
                      <>
                        <p style={{ opacity: 0.9 }}>
                          Check Out: {formatTime(todayAttendance.checkOut)}
                        </p>
                        <p
                          style={{
                            marginTop: "0.5rem",
                            fontSize: "18px",
                            fontWeight: "600",
                          }}
                        >
                          Duration:{" "}
                          {calculateDuration(
                            todayAttendance.checkIn,
                            todayAttendance.checkOut
                          )}
                        </p>
                      </>
                    )}
                  </div>
                ) : (
                  <p style={{ opacity: 0.9 }}>Not checked in yet</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                gap: "1rem",
                marginTop: "2rem",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={handleCheckIn}
                disabled={!canCheckIn || actionLoading || loading}
                style={{
                  padding: "1rem 2.5rem",
                  background:
                    canCheckIn && !actionLoading
                      ? "rgba(255,255,255,0.95)"
                      : "rgba(255,255,255,0.3)",
                  color: canCheckIn && !actionLoading ? "#2e7d32" : "#999",
                  border: "none",
                  borderRadius: "12px",
                  cursor:
                    canCheckIn && !actionLoading ? "pointer" : "not-allowed",
                  fontSize: "16px",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  transition: "all 0.3s ease",
                  boxShadow:
                    canCheckIn && !actionLoading
                      ? "0 4px 15px rgba(0,0,0,0.2)"
                      : "none",
                }}
              >
                {actionLoading ? (
                  <>
                    <span className="spinner"></span> Processing...
                  </>
                ) : (
                  <>🟢 Check In</>
                )}
              </button>

              <button
                onClick={handleCheckOut}
                disabled={!canCheckOut || actionLoading || loading}
                style={{
                  padding: "1rem 2.5rem",
                  background:
                    canCheckOut && !actionLoading
                      ? "rgba(255,255,255,0.95)"
                      : "rgba(255,255,255,0.3)",
                  color: canCheckOut && !actionLoading ? "#c62828" : "#999",
                  border: "none",
                  borderRadius: "12px",
                  cursor:
                    canCheckOut && !actionLoading ? "pointer" : "not-allowed",
                  fontSize: "16px",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  transition: "all 0.3s ease",
                  boxShadow:
                    canCheckOut && !actionLoading
                      ? "0 4px 15px rgba(0,0,0,0.2)"
                      : "none",
                }}
              >
                {actionLoading ? (
                  <>
                    <span className="spinner"></span> Processing...
                  </>
                ) : (
                  <>🔴 Check Out</>
                )}
              </button>
            </div>

            {alreadyCheckedOut && (
              <p
                style={{
                  marginTop: "1rem",
                  background: "rgba(255,255,255,0.2)",
                  padding: "0.75rem 1rem",
                  borderRadius: "8px",
                  display: "inline-block",
                }}
              >
                ✅ You have completed your attendance for today!
              </p>
            )}
          </div>

          {/* Stats Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <StatCard
              title="Present Days"
              value={records.filter((r) => r.status === "Present").length}
              color="#2e7d32"
              icon="✅"
            />
            <StatCard
              title="Absent Days"
              value={records.filter((r) => r.status === "Absent").length}
              color="#c62828"
              icon="❌"
            />
            <StatCard
              title="Leave Days"
              value={records.filter((r) => r.status === "Leave").length}
              color="#ef6c00"
              icon="📅"
            />
            <StatCard
              title="This Month"
              value={
                records.filter((r) => {
                  const recordDate = new Date(r.date);
                  const now = new Date();
                  return (
                    recordDate.getMonth() === now.getMonth() &&
                    recordDate.getFullYear() === now.getFullYear() &&
                    r.status === "Present"
                  );
                }).length
              }
              color="#667eea"
              icon="📊"
            />
          </div>

          {/* Attendance History */}
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1.5rem",
                borderBottom: "1px solid #eee",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2 style={{ fontSize: "20px", color: "#1a1a2e" }}>
                📋 Attendance History
              </h2>
              <span style={{ color: "#666", fontSize: "14px" }}>
                Last {records.length} records
              </span>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ background: "#f8f9fa" }}>
                  <tr>
                    <th style={tableHeaderStyle}>Date</th>
                    <th style={tableHeaderStyle}>Check In</th>
                    <th style={tableHeaderStyle}>Check Out</th>
                    <th style={tableHeaderStyle}>Duration</th>
                    <th style={tableHeaderStyle}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan="5"
                        style={{
                          padding: "3rem",
                          textAlign: "center",
                          color: "#666",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.5rem",
                          }}
                        >
                          Loading attendance records...
                        </div>
                      </td>
                    </tr>
                  ) : records.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        style={{
                          padding: "3rem",
                          textAlign: "center",
                          color: "#666",
                        }}
                      >
                        No attendance records found. Check in to start tracking!
                      </td>
                    </tr>
                  ) : (
                    records.map((record) => {
                      const statusStyle = getStatusStyle(record.status);
                      const isToday =
                        new Date(record.date).toDateString() ===
                        new Date().toDateString();

                      return (
                        <tr
                          key={record._id}
                          style={{
                            borderBottom: "1px solid #eee",
                            background: isToday ? "#f8f9ff" : "white",
                          }}
                        >
                          <td style={{ padding: "1rem" }}>
                            <div
                              style={{ fontWeight: "500", color: "#1a1a2e" }}
                            >
                              {formatDate(record.date)}
                            </div>
                            {isToday && (
                              <span
                                style={{
                                  fontSize: "11px",
                                  background: "#667eea",
                                  color: "white",
                                  padding: "2px 8px",
                                  borderRadius: "10px",
                                }}
                              >
                                Today
                              </span>
                            )}
                          </td>
                          <td style={{ padding: "1rem", color: "#2e7d32" }}>
                            {formatTime(record.checkIn)}
                          </td>
                          <td style={{ padding: "1rem", color: "#c62828" }}>
                            {formatTime(record.checkOut)}
                          </td>
                          <td style={{ padding: "1rem", color: "#666" }}>
                            {calculateDuration(record.checkIn, record.checkOut)}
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
                              {record.status}
                            </span>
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

        <style jsx>{`
          .spinner {
            width: 16px;
            height: 16px;
            border: 2px solid #ccc;
            border-top: 2px solid #333;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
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
    </ProtectedRoute>
  );
}

// Stat Card Component
function StatCard({ title, value, color, icon }) {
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
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ fontSize: "20px" }}>{icon}</span>
        <span style={{ color: "#666", fontSize: "13px" }}>{title}</span>
      </div>
      <p
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: color,
          margin: "0.5rem 0 0 0",
        }}
      >
        {value}
      </p>
    </div>
  );
}

// Styles
const tableHeaderStyle = {
  padding: "1rem",
  textAlign: "left",
  fontWeight: "600",
  color: "#1a1a2e",
  fontSize: "14px",
};
