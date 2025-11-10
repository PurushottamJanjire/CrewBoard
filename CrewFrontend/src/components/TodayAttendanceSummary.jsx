import React, { useEffect, useState } from "react";
import axios from "axios";

function TodayAttendanceSummary() {
  const [summary, setSummary] = useState({ present: 0, absent: 0, leave: 0 });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/attendance/today-summary", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSummary(res.data);
      } catch (err) {
        console.error("Error fetching attendance summary:", err);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="card shadow-sm text-center p-3">
      <h5>📅 Today’s Attendance</h5>
      <p>Present: {summary.present}</p>
      <p>Absent: {summary.absent}</p>
      <p>On Leave: {summary.leave}</p>
    </div>
  );
}

export default TodayAttendanceSummary;
