import { useEffect, useState } from "react";
import axios from "axios";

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


  return (
    <div className="card p-4 shadow-sm">
      <h5 className="mb-3 text-primary text-center">Today's Attendance</h5>
      <p><strong>Date:</strong> {today}</p>
      <p><strong>Check-in:</strong> {attendance?.checkInTime || "-"}</p>
      <p><strong>Check-out:</strong> {attendance?.checkOutTime || "-"}</p>

      <div className="mt-3 text-center">
        {!attendance ? (
          <p className="text-secondary">Loading...</p>
        ) : attendance.checkInTime == null ? (
          <p className="text-warning fw-bold">Please complete check-in!</p>
        ) : attendance.checkOutTime == null ? (
          <p className="text-danger fw-bold">Your check-out is remaining</p>
        ) : (
          <p className="text-success fw-bold">You have checked out for today!</p>
        )}
      </div>
    </div>
  );
}

export default EmpAttendanceCard;
