import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/PendingRequests.css";

function PendingRequests() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/leave/user/get-all-leaves", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(response.data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8081/api/leave/user/leave-status?leaveId=${id}&status=${status}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setRequests((prev) => prev.filter((req) => req.leave_id !== id));
    } catch (err) {
      console.error(err.message);
    }
  };

  const pendingData = requests.filter((req) => req.status === "Unchecked");

  if (pendingData.length === 0) return null;

  return (
    <div className="leave-requests-container fade-in">
      <div className="d-flex align-items-center mb-4">
        <div className="icon-pulse me-3">🌴</div>
        <div>
          <h3 className="text-white fw-bold mb-0">Pending Leave Requests</h3>
          <p className="text-light-50 small mb-0">Review and manage employee absence applications</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="table-responsive">
          <table className="custom-glass-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Reason</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {pendingData.map((req) => (
                <tr key={req.leave_id}>
                  <td className="text-muted small">#{req.leave_id}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="emp-avatar-small me-2">
                        {req.employee.fname.charAt(0)}
                      </div>
                      <span className="fw-bold">{req.employee.fname+" "+req.employee.lname}</span>
                    </div>
                  </td>
                  <td>
                    <span className="reason-bubble">{req.reason}</span>
                  </td>
                  <td>
                    <div className="d-flex justify-content-center gap-2">
                      <button 
                        className="action-btn approve" 
                        onClick={() => updateStatus(req.leave_id, "Approved")}
                        title="Approve Leave"
                      >
                        <i className="bi bi-check-lg"></i> Approve
                      </button>
                      <button 
                        className="action-btn reject" 
                        onClick={() => updateStatus(req.leave_id, "Rejected")}
                        title="Reject Leave"
                      >
                        <i className="bi bi-x-lg"></i> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PendingRequests;