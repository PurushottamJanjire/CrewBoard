// src/components/AttendanceSummary.jsx
import { useEffect, useState } from "react";
import axios from "axios";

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
    <div className="card p-3 shadow-sm border-0 h-100">
      <h5 className="card-title mb-3 text-primary">Attendance Summary (This Month)</h5>
      {!summary ? (
        <p>Loading...</p>
      ) : (
        <>
          <p><strong>Days Present:</strong> {summary.presentDays}</p>
          <p><strong>Days Absent:</strong> {summary.absentDays}</p>
          <p><strong>Late Entries:</strong> {summary.lateDays}</p>
        </>
      )}
    </div>
  );
}

export default AttendanceSummary;
