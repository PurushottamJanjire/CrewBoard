import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import "../styles/Dashboard.css";
import TotalEmployees from "./TotalEmployees";
import ActiveEmployees from "./ActiveEmployees";
import TodayAttendanceSummary from "./TodayAttendanceSummary";
import PendingLeaves from "./PendingLeaves";

function Dashboard() {
  return (
    <div className="dashboard-container d-flex">
      <aside className="sidebar d-flex flex-column p-3">
        <h2 className="sidebar-brand">CrewBoard</h2>
        <ul className="nav flex-column mt-4">
          <li className="nav-item">
            <a href="/admin-dashboard/employees" className="nav-link">
              Employees
            </a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/add-employee" className="nav-link">
              Add Employee
            </a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/payments" className="nav-link">
              Payments
            </a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/add-payment" className="nav-link">
              Add Payment
            </a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/leaves" className="nav-link">
              Leave Requests
            </a>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content flex-grow-1">
        <Navbar role="Admin" />
        <div className="content p-4">
          {/* Dashboard Cards */}
          <div className="row g-4">
            <div className="col-md-3">
              <TotalEmployees />
            </div>
            <div className="col-md-3">
              <ActiveEmployees />
            </div>
            <div className="col-md-3">
              <TodayAttendanceSummary />
            </div>
            <div className="col-md-3">
              <PendingLeaves />
            </div>
          </div>

          {/* Outlet for sub-pages */}
          <div className="mt-4">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
