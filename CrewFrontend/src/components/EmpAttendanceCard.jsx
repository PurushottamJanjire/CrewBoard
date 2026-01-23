import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/EmpAttendanceCard.css";

function EmpAttendanceCard({ user }) {
  const [attendance, setAttendance] = useState(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const date = new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    setToday(date);
  }, []);

  const fetchTodayAttendance = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:8081/api/emp/todays-attendance`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAttendance(response.data);
    } catch (err) {
      console.error("Error fetching today's attendance:", err);
    }
  };

  useEffect(() => {
    if (user) fetchTodayAttendance();
  }, [user]);

  const getStatusConfig = () => {
    if (!attendance) return { class: "pending", text: "Updating info..." };
    if (!attendance.checkInTime) return { class: "warning", text: "Check-in Required" };
    if (!attendance.checkOutTime) return { class: "working", text: "Shift in Progress" };
    return { class: "success", text: "Shift Completed" };
  };

  const status = getStatusConfig();

  return (
    <div className="glass-card attendance-card h-100">
      <div className="card-header-glass d-flex justify-content-between align-items-center">
        <h5 className="mb-0 fw-bold">Daily Log</h5>
        <span className={`status-dot-indicator ${status.class}`}></span>
      </div>

      <div className="card-body p-4 text-center">
        <div className="date-badge mb-4">{today}</div>

        <div className="time-display-grid">
          <div className="time-block">
            <small className="label">Check In</small>
            <p className="time-val">{attendance?.checkInTime || "--:--"}</p>
          </div>
          <div className="time-divider"></div>
          <div className="time-block">
            <small className="label">Check Out</small>
            <p className="time-val">{attendance?.checkOutTime || "--:--"}</p>
          </div>
        </div>

        <div className={`status-message-box mt-4 ${status.class}`}>
          <p className="mb-0 fw-bold">{status.text}</p>
        </div>
      </div>
    </div>
  );
}

export default EmpAttendanceCard;