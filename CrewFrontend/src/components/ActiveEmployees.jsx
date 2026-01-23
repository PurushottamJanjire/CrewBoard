import React, { useEffect, useState } from "react";
import axios from "axios";

function ActiveEmployees() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const fetchActive = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/employee", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setActive(res.data.length);
      } catch (err) {
        console.error("Error fetching active employees:", err);
      }
    };
    fetchActive();
  }, []);

   const [summary, setSummary] = useState({ Present: 0, Absent: 0, OnLeave: 0 });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/user/present-cnt", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSummary(res.data);
      } catch (err) {
        console.error("Error fetching attendance summary:", err);
      }
    };
    fetchSummary();
  }, []);

  
  const containerStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "20px",
    padding: "20px",
    height: "100%",
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
    transition: "transform 0.3s ease",
  };
  const statsWrapperStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px"
  };
   const headerStyle = {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: "1rem",
    fontWeight: "600",
    marginBottom: "15px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  };
  const statItemStyle = (color) => ({
    flex: 1,
    textAlign: "center",
    padding: "10px 5px",
    borderRadius: "12px",
    background: "rgba(255, 255, 255, 0.03)",
    border: `1px solid ${color}33`, 
  });

  const labelStyle = {
    display: "block",
    fontSize: "0.65rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    color: "rgba(255, 255, 255, 0.4)",
    marginBottom: "4px"
  };

  const valueStyle = (color) => ({
    fontSize: "1.4rem",
    fontWeight: "800",
    color: color,
    textShadow: `0 0 10px ${color}44`
  });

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
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
  };

  const iconContainerStyle = {
    position: "relative",
    background: "rgba(16, 185, 129, 0.1)", 
    padding: "12px",
    borderRadius: "14px",
    marginBottom: "15px",
    fontSize: "1.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  const statusDotStyle = {
    position: "absolute",
    top: "5px",
    right: "5px",
    width: "10px",
    height: "10px",
    backgroundColor: "#10b981", 
    borderRadius: "50%",
    boxShadow: "0 0 8px #10b981"
  };

  const titleStyle = {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: "0.85rem",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    marginBottom: "8px",
    fontWeight: "600",
  };

  const countStyle = {
    color: "#10b981", 
    fontSize: "2.5rem",
    fontWeight: "800",
    margin: "0",
    textShadow: "0 0 15px rgba(16, 185, 129, 0.2)",
  };

  return (
    <>
    <div 
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
      }}
    >
      <div style={iconContainerStyle}>
        <span style={statusDotStyle}></span>
        🏢
      </div>
      <h5 style={titleStyle}>Active Staff</h5>
      <h3 style={countStyle}>{active}</h3>

    </div>
     <div 
      style={containerStyle}
      onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={headerStyle}>
        <span>📅</span> Today's Attendance
      </div>

      <div style={statsWrapperStyle}>

        <div style={statItemStyle("#10b981")}>
          <span style={labelStyle}>Present</span>
          <p style={valueStyle("#10b981")}>{summary.Present}</p>
        </div>

        <div style={statItemStyle("#ef4444")}>
          <span style={labelStyle}>Absent</span>
          <p style={valueStyle("#ef4444")}>{active-summary.Present-summary.OnLeave}</p>
        </div>


        <div style={statItemStyle("#f59e0b")}>
          <span style={labelStyle}  >Excused</span>
          <p  style={valueStyle("#f59e0b")}>{summary.OnLeave}</p>
        </div>
      </div>
    </div>
    </>

  );
}

export default ActiveEmployees;