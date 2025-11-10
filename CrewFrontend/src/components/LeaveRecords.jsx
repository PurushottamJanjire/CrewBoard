// src/components/LeaveRecords.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/LeaveRecords.css";

function LeaveRecords() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/leave/employee/all-leaves", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setLeaves(res.data);
      } catch (err) {
        setError("Failed to fetch leave records.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, []);

  if (loading) return <p className="text-center">Loading leave records...</p>;
  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div className="leave-records-page">
      <h3 className="text-center mb-4">Leave Records</h3>
      <div className="card table-card p-3">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  No leave records found.
                </td>
              </tr>
            ) : (
              leaves.map((l, idx) => (
                <tr key={idx}>
                  <td>{l.type}</td>
                  <td>{l.startDate}</td>
                  <td>{l.endDate}</td>
                  <td>{l.reason}</td>
                  <td className={
                    l.status === "Approved" ? "text-success"
                      : l.status === "Unchecked" ? "text-primary"
                        : l.status === "Rejected" ? "text-danger"
                          : ""
                  }>
                    {l.status}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveRecords;
