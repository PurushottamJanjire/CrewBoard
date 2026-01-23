import React, { useEffect, useState } from "react";
import axios from "axios";

function TotalEmployees() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/employee", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCount(res.data.length);
      } catch (err) {
        console.error("Error fetching total employees:", err);
      }
    };
    fetchCount();
  }, []);

  // Inline Style Objects
  const cardStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "20px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    transition: "transform 0.3s ease",
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
  };

  const titleStyle = {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: "0.9rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginBottom: "10px",
    fontWeight: "600",
  };

  const countStyle = {
    color: "#3b82f6", // Bright blue to stand out
    fontSize: "2.5rem",
    fontWeight: "800",
    margin: "0",
    textShadow: "0 0 15px rgba(59, 130, 246, 0.3)",
  };

  const iconStyle = {
    background: "rgba(59, 130, 246, 0.1)",
    padding: "10px",
    borderRadius: "12px",
    marginBottom: "15px",
    fontSize: "1.5rem"
  };

  return (
    <div 
      style={cardStyle} 
      onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={iconStyle}>👥</div>
      <h5 style={titleStyle}>Total Workforce</h5>
      <h3 style={countStyle}>{count}</h3>
    </div>
  );
}

export default TotalEmployees;