import { useState } from "react";
import axios from "axios";
import "../styles/LeaveRequests.css";

function LeaveRequests() {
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

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
     await axios.put(
  `http://localhost:8081/api/leave/user/leave-status?leaveId=${id}&status=${status}`,
  {},
  {
    headers: { Authorization: `Bearer ${token}` },
  }
);

      fetchRequests(); 
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="leave-requests">
      <h3>Leave Requests</h3>
      <button className="btn btn-outline-danger mb-3" onClick={fetchRequests}>
        Load Requests
      </button>
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-danger">
            <tr>
              <th>ID</th>
              <th>Employee</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.leave_id}>
                <td>{req.leave_id}</td>
                <td>{req.employee.name}</td>
                <td>{req.reason}</td>
                <td>{req.status}</td>
                <td>
                  <button className="btn btn-success btn-sm me-2" onClick={() => updateStatus(req.leave_id, "Approved")}>
                    Approve
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => updateStatus(req.leave_id, "Rejected")}>
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveRequests;
