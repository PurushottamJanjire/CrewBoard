import Navbar from './Navbar';
import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import "../styles/Dashboard.css";

function EmpDashboard() {
  const [user, setUser] = useState(null);
  const [checkedIn, setCheckedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const fetchEmployee = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const empRes = await axios.get("http://localhost:8081/api/emp", { headers });
      setUser(empRes.data);

      const attendanceRes = await axios.get("http://localhost:8081/api/emp/my-attendance", { headers });
      setCheckedIn(attendanceRes.data);
    } catch (err) {
      console.error("Error fetching employee:", err);
    }
  }, []);

  const handleCheck = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      if (!checkedIn) {
        const result = await axios.post("http://localhost:8081/api/emp/check-in", {}, { headers });
        if (!result.data) {
          alert("You are already marked as present!");
        } else {
          setCheckedIn(true);
        }
      } else {
        await axios.put("http://localhost:8081/api/emp/check-out", {}, { headers });
        setCheckedIn(false);
      }
    } catch (err) {
      console.error("Attendance error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, [fetchEmployee]);

  const isActive = (path) => location.pathname === path ? "active-link" : "";

  return (
    <div className="dashboard-wrapper">
      <aside className="sidebar-glass">
        <div className="sidebar-header">
          <div className="logo-icon">C</div>
          <h2 className="brand-name">CrewBoard</h2>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <small className="nav-label">SELF SERVICE</small>
            <Link className={`nav-link-custom ${isActive("/emp-dashboard")}`} to="/emp-dashboard">
              <span className="nav-icon">🏠</span> Home
            </Link>
            <Link className={`nav-link-custom ${isActive("/emp-dashboard/apply-leave")}`} to="/emp-dashboard/apply-leave">
              <span className="nav-icon">📝</span> Apply Leave
            </Link>
            <Link className={`nav-link-custom ${isActive("/emp-dashboard/leaves-record")}`} to="/emp-dashboard/leaves-record">
              <span className="nav-icon">📂</span> Leave Records
            </Link>
            <Link className={`nav-link-custom ${isActive("/emp-dashboard/salary")}`} to="/emp-dashboard/salary">
              <span className="nav-icon">💰</span> Salary Details
            </Link>
          </div>

          <div className="attendance-section mt-auto p-2">
            <div className={`status-card ${checkedIn ? 'status-online' : 'status-offline'}`}>
               <p className="small mb-1">{checkedIn ? "Currently Working" : "Not Checked In"}</p>
               <button
                className={`attendance-btn ${checkedIn ? "btn-out" : "btn-in"}`}
                onClick={handleCheck}
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm"></span> : checkedIn ? "Check Out" : "Check In"}
              </button>
            </div>
          </div>
        </nav>
      </aside>

      <main className="main-viewport">
        <Navbar role="Employee" />
        <div className="scrollable-content p-4">
          {!user ? (
            <div className="loader-container"><div className="spinner-border text-primary"></div></div>
          ) : (
            <div className="fade-in">
              <div className="welcome-glass mb-4">
                <div className="d-flex align-items-center gap-3">
                    <div className="user-avatar-large">{user.name.charAt(0)}</div>
                    <div>
                        <h2 className="mb-0 fw-bold text-white">Welcome back, {user.fname+" "+user.lname}</h2>
                        <p className="text-light-50 mb-0">{user.department} Department</p>
                    </div>
                </div>
              </div>
              <div className="glass-panel mt-4">
                <Outlet context={{ user }} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default EmpDashboard;