import Navbar from './Navbar';
import { Outlet } from "react-router-dom";
import { useState, useEffect } from 'react';
import axios from 'axios';
import AttendanceSummary from './AttendanceSummary';
import LeaveSummary from './LeaveSummary';

function EmpDashboard() {
  const [user, setUser] = useState(null);
  const [checkedIn, setCheckedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch employee + attendance status
  const fetchEmployee = async () => {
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
  };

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
          alert("Done! You are marked present.");
          setCheckedIn(true);
        }
      } else {
        await axios.put("http://localhost:8081/api/emp/check-out", {}, { headers });
        alert("Checked out successfully!");
        setCheckedIn(false);
      }
    } catch (err) {
      console.error("Error during attendance action:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, []);

  return (
    <>
      <Navbar role="Employee" />
      <div className="dashboard-container d-flex">
      
        <aside className="sidebar d-flex flex-column p-3">
          <h2 className="sidebar-brand">CrewBoard</h2>
          <ul className="nav flex-column mt-4">
            <li className="nav-item"><a href="/emp-dashboard" className="nav-link">Home</a></li>
            <li className="nav-item"><a href="/emp-dashboard/apply-leave" className="nav-link">Apply For Leave</a></li>
            <li className="nav-item"><a href="/emp-dashboard/leaves-record" className="nav-link">Leaves Record</a></li>
            <li className="nav-item"><a href="/emp-dashboard/salary" className="nav-link">Salary Details</a></li>
          </ul>

          <div className="mt-4 text-center">
            <button
              className={`btn ${checkedIn ? "btn-danger" : "btn-success"} w-100`}
              onClick={handleCheck}
              disabled={loading}
            >
              {loading ? "Processing..." : checkedIn ? "Check-Out" : "Check-In"}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content flex-grow-1">
          <div className="content p-4">
            {!user ? (
              <p>Loading employee details...</p>
            ) : (
              <>
                <div className=" p-3 mb-4 shadow-sm">
                  <h4 className="mb-3">Welcome, {user.name}</h4>
                  <Outlet context={{ user }} />
                 
                </div>

                
               

               
               
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
}

export default EmpDashboard;
