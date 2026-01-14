"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllLeaves,
  approveLeave,
  rejectLeave,
} from "@/lib/features/leaveSlice";
import Navbar from "@/components/Navbar";
import Table from "@/components/Table";
import StatusBadge from "@/components/StatusBadge";

export default function AdminLeavesPage() {
  const dispatch = useDispatch();
  const { leaves, loading } = useSelector((state) => state.leave);

  useEffect(() => {
    dispatch(fetchAllLeaves());
  }, [dispatch]);

  const handleApprove = async (id) => {
    await dispatch(approveLeave(id));
  };

  const handleReject = async (id) => {
    await dispatch(rejectLeave(id));
  };

  const columns = [
    {
      key: "employee",
      label: "Employee",
      render: (row) => row.employee?.full_name || "N/A",
    },
    {
      key: "from",
      label: "From",
      render: (row) => new Date(row.from).toLocaleDateString(),
    },
    {
      key: "to",
      label: "To",
      render: (row) => new Date(row.to).toLocaleDateString(),
    },
    { key: "reason", label: "Reason" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) =>
        row.status === "Pending" ? (
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={() => handleApprove(row._id)}
              style={{
                padding: "0.5rem 1rem",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Approve
            </button>
            <button
              onClick={() => handleReject(row._id)}
              style={{
                padding: "0.5rem 1rem",
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Reject
            </button>
          </div>
        ) : (
          <span style={{ color: "#666" }}>-</span>
        ),
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar />
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ color: "#333", marginBottom: "2rem" }}>Leave Requests</h1>

        <Table
          columns={columns}
          data={leaves}
          loading={loading}
          emptyMessage="No leave requests found"
        />
      </div>
    </div>
  );
}
