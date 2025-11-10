// src/components/EmpHome.jsx
import "../styles/EmpHome.css";
import { useOutletContext } from "react-router-dom";
import EmpAttendanceCard from './EmpAttendanceCard';
import AttendanceSummary from './AttendanceSummary';
import LeaveSummary from './LeaveSummary';

function EmpHome() {
  
  const { user } = useOutletContext();
  

  return (
    <div className="emp-home-page">
      <div className="row">
        <div className="col-md-6">
          <div className="emp-overview card p-4 shadow-sm">
            <p><strong>Name:</strong> {user?.name || "-"}</p>
            <p><strong>Department:</strong> {user?.department || "-"}</p>
            <p><strong>Salary:</strong> ${user?.salary || "-"}</p>
            <p><strong>Joining Date:</strong> {user?.date_of_join || "-"}</p>
            <p><strong>Phone:</strong> {user?.phone || "-"}</p>
            <p><strong>Address:</strong> {user?.address || "-"}</p>
          </div>
        </div>

        <div className="col-md-6">
          <EmpAttendanceCard user={user} />
        </div>
          <div className="row g-4 mb-4">
                  <div className="col-md-6"><AttendanceSummary /></div>
                  <div className="col-md-6"><LeaveSummary /></div>
                </div>
      </div>
    </div>
  );
}

export default EmpHome;
