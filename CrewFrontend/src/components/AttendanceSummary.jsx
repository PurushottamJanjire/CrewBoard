import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AttendanceSummary.css";

function AttendanceSummary() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:8081/api/emp/attendance-summary", { headers });
        setSummary(res.data);
      } catch (err) {
        console.error("Error fetching attendance summary:", err);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="attendance-summary-container">
      <h6 className="summary-title">
        <span className="title-accent"></span> Monthly Attendance
      </h6>

      {!summary ? (
        <div className="summary-loader">
          <span className="spinner-border spinner-border-sm"></span>
        </div>
      ) : (
        <div className="summary-stats-grid">
          <div className="stat-card-mini present">
            <div className="stat-info">
              <span className="stat-label">Present</span>
              <h3 className="stat-value">{summary.present}</h3>
            </div>
            <div className="stat-icon-bg">✅</div>
          </div>

          <div className="stat-card-mini absent">
            <div className="stat-info">
              <span className="stat-label">Absent</span>
              <h3 className="stat-value">{summary.absent}</h3>
            </div>
            <div className="stat-icon-bg">❌</div>
          </div>

          <div className="stat-card-mini leave">
            <div className="stat-info">
              <span className="stat-label">On Leave</span>
              <h3 className="stat-value">{summary.onLeave}</h3>
            </div>
            <div className="stat-icon-bg">📝</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AttendanceSummary;