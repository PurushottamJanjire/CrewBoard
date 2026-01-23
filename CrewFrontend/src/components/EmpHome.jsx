import "../styles/EmpHome.css";
import { useOutletContext } from "react-router-dom";
import EmpAttendanceCard from './EmpAttendanceCard';
import AttendanceSummary from './AttendanceSummary';
import LeaveSummary from './LeaveSummary';

function EmpHome() {
  const { user } = useOutletContext();

  return (
    <div className="emp-home-page fade-in">
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="glass-card profile-details-card h-100">
            <div className="card-header-glass">
              <h5 className="mb-0 fw-bold"><i className="bi bi-person-badge me-2"></i>Personal Overview</h5>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <label>Full Name</label>
                  <p>{user?.fname+" "+user.lname || "—"}</p>
                </div>
                <div className="info-item">
                  <label>Department</label>
                  <p className="dept-badge">{user?.department || "—"}</p>
                </div>
                <div className="info-item">
                  <label>Monthly Salary</label>
                  <p className="text-success fw-bold">₹{user?.salary || "—"}</p>
                </div>
                <div className="info-item">
                  <label>Date of Joining</label>
                  <p>{user?.date_of_join || "—"}</p>
                </div>
                <div className="info-item">
                  <label>Contact Number</label>
                  <p>{user?.phone || "—"}</p>
                </div>
                <div className="info-item">
                  <label>Residential Address</label>
                  <p className="text-truncate-2">{user?.address || "—"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <EmpAttendanceCard user={user} />
        </div>

        <div className="col-12 mt-2">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="summary-wrapper glass-card">
                <AttendanceSummary />
              </div>
            </div>
            <div className="col-md-6">
              <div className="summary-wrapper glass-card">
                <LeaveSummary />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmpHome;