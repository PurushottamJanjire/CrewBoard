import React, { useEffect, useState } from "react";
import axios from "axios";

function PendingLeaves() {
  const [pending, setPending] = useState(0);

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/leave/user/get-all-leaves", {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        // Optimized counting logic
        const count = res.data.filter(leave => leave.status === "Unchecked").length;
        setPending(count);
      } catch (err) {
        console.error("Error fetching pending leaves:", err);
      }
    };
    fetchPending();
  }, []);

  // --- Inline Style Objects ---
  const cardStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "20px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
    cursor: "pointer"
  };

  const iconWrapperStyle = {
    background: "rgba(245, 158, 11, 0.15)", // Amber background
    padding: "12px",
    borderRadius: "14px",
    marginBottom: "12px",
    fontSize: "1.5rem",
    color: "#f59e0b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  const titleStyle = {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: "0.85rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginBottom: "5px",
    fontWeight: "600",
  };

  const countStyle = {
    color: "#f59e0b", // Amber text
    fontSize: "2.5rem",
    fontWeight: "800",
    margin: "0",
    textShadow: "0 0 15px rgba(245, 158, 11, 0.4)",
  };

  const badgeStyle = {
    marginTop: "8px",
    fontSize: "0.7rem",
    padding: "4px 10px",
    borderRadius: "20px",
    background: pending > 0 ? "rgba(245, 158, 11, 0.2)" : "rgba(255, 255, 255, 0.1)",
    color: pending > 0 ? "#fbbf24" : "rgba(255, 255, 255, 0.4)",
    fontWeight: "bold"
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
      }}
    >
      <div style={iconWrapperStyle}>🌴</div>
      <h5 style={titleStyle}>Pending Requests</h5>
      <h3 style={countStyle}>{pending}</h3>
      <div style={badgeStyle}>
        {pending > 0 ? "REQUIRES ACTION" : "ALL CAUGHT UP"}
      </div>
    </div>
  );
}

export default PendingLeaves;