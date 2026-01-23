import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/LeaveSummary.css";

function LeaveSummary() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:8081/api/leave/employee/leaves-summary", { headers });
        setSummary(res.data);
      } catch (err) {
        console.error("Error fetching leave summary:", err);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="leave-summary-container">
      <h6 className="summary-title">
        <span className="title-accent-green"></span> Leave Overview
      </h6>

      {!summary ? (
        <div className="summary-loader">
          <span className="spinner-border spinner-border-sm text-success"></span>
        </div>
      ) : (
        <div className="leave-stats-stack">
          <div className="total-leave-hero mb-3">
            <span className="hero-label">Total Taken</span>
            <h2 className="hero-value">{summary.LeavesTaken}</h2>
            <div className="hero-progress-bar">
              <div className="progress-fill" style={{ width: `${(summary.LeavesTaken / 4) * 100}%` }}></div>
            </div>
          </div>

          <div className="leave-grid-mini">
            <div className="mini-stat-box">
              <small>Paid</small>
              <p>{summary.Paid}</p>
            </div>
            <div className="mini-stat-box">
              <small>Casual</small>
              <p>{summary.Casual}</p>
            </div>
            <div className="mini-stat-box highlight">
              <small>Applied</small>
              <p>{summary.applied}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeaveSummary;