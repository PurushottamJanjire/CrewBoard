import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "../styles/LeaveRequests.css";

function LeaveRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/leave/user/get-all-leaves", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchRequests() }, [fetchRequests]);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8081/api/leave/user/leave-status?leaveId=${id}&status=${status}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRequests(); 
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{height: '80vh'}}>
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="leave-container p-4 fade-in">
      <div className="header-section mb-5">
        <h2 className="text-white fw-bold">Leave Management</h2>
        <p className="text-light-50">Review and respond to employee applications</p>
      </div>

      {requests.length === 0 ? (
        <div className="glass-panel p-5 text-center">
          <h4 className="text-muted">No leave requests found.</h4>
        </div>
      ) : (
        <div className="row g-4">
          {requests.map((req) => {
            const statusLower = req.status.toLowerCase();
            const isActionable = statusLower === "pending" || statusLower === "unchecked";

            return (
              <div className="col-12 col-md-6 col-xl-4" key={req.leave_id}>
                <div className={`leave-glass-card ${statusLower}`}>
                  <div className="card-top d-flex justify-content-between align-items-start">
                    <div className="emp-info d-flex align-items-center">
                      <span className="emp-avatar-circle me-3">
                        {req.employee?.fname.charAt(0)}
                      </span>
                      <div>
                        <h5 className="mb-0 text-white small fw-bold">{req.employee?.fname+" "+req.employee.lname}</h5>
                        <small className="text-light-50">REQ-#{req.leave_id}</small>
                      </div>
                    </div>
                    <span className={`status-pill-badge ${statusLower}`}>
                      {req.status}
                    </span>
                  </div>

                  <div className="card-middle my-4">
                    <label className="glass-label-sub">Reason for Leave</label>
                    <p className="reason-text-box">{req.reason}</p>
                  </div>

                  {isActionable? (
                    <div className="card-actions d-flex gap-2">
                      <button 
                        className="btn-glass-action approve flex-grow-1" 
                        onClick={() => updateStatus(req.leave_id, "Approved")}
                        disabled={updatingId === req.leave_id}
                      >
                        {updatingId === req.leave_id ? "..." : "Approve"}
                      </button>
                      <button 
                        className="btn-glass-action reject flex-grow-1" 
                        onClick={() => updateStatus(req.leave_id, "Rejected")}
                        disabled={updatingId === req.leave_id}
                      >
                        Reject
                      </button>
                    </div>
                  ):(<div className="card-actions d-flex gap-2">
                  <button 
                        className={req.status==="Approved"?"btn-glass-action noactiona flex-grow-1 "
                          :"btn-glass-action noactionr flex-grow-1 "
                        } 
                        disabled="true"
                      >{req.status}</button>
                      </div>)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LeaveRequests;