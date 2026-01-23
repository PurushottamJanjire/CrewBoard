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
        setError("Failed to load your leave history.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Approved": return "status-approved";
      case "Rejected": return "status-rejected";
      case "Pending": 
      case "Unchecked": return "status-pending";
      default: return "status-default";
    }
  };

  if (loading) return (
    <div className="loader-box">
      <div className="spinner-border text-primary"></div>
      <p className="mt-2 text-light-50">Fetching records...</p>
    </div>
  );

  return (
    <div className="leave-records-container fade-in">
      <div className="records-header mb-4">
        <h3 className="fw-bold text-white">Leave History</h3>
        <p className="text-light-50">Track all your past and current leave applications</p>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="table-responsive">
          <table className="custom-glass-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Duration</th>
                <th>Reason</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves? (
                <tr>
                  <td colSpan="4" className="text-center py-5 text-muted">
                    No leave applications found.
                  </td>
                </tr>
              ) : (
                leaves.map((l, idx) => (
                  <tr key={idx}>
                    <td>
                      <span className="type-indicator">{l.type}</span>
                    </td>
                    <td>
                      <div className="date-stack">
                        <span className="date-main">{l.startDate}</span>
                        <span className="date-sub">to {l.endDate}</span>
                      </div>
                    </td>
                    <td className="reason-cell">
                      <div className="reason-scroll">{l.reason}</div>
                    </td>
                    <td className="text-center">
                      <span className={`status-pill ${getStatusBadgeClass(l.status)}`}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LeaveRecords;