import { Outlet, Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "../styles/Dashboard.css";
import TotalEmployees from "./TotalEmployees";
import ActiveEmployees from "./ActiveEmployees";
import PendingLeaves from "./PendingLeaves";
import PendingRequests from "./PendingRequests";
import EmployeeForm from "./AddEmployee";

function Dashboard() {
  const location = useLocation();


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
            <small className="nav-label">MANAGEMENT</small>
            <div className="nav-item-custom">
                <EmployeeForm />
            </div>
            <Link className={`nav-link-custom ${isActive("/admin-dashboard/employees")}`} to="/admin-dashboard/employees">
              <span className="nav-icon">👥</span> Employees
            </Link>
          </div>

          <div className="nav-group">
            <small className="nav-label">FINANCE</small>
            <Link className={`nav-link-custom ${isActive("/admin-dashboard/payments")}`} to="/admin-dashboard/payments">
              <span className="nav-icon">💳</span> Payments
            </Link>
            <Link className={`nav-link-custom ${isActive("/admin-dashboard/add-payment")}`} to="/admin-dashboard/add-payment">
              <span className="nav-icon">➕</span> Add Payment
            </Link>
          </div>

          <div className="nav-group">
            <small className="nav-label">OPERATIONS</small>
            <Link className={`nav-link-custom ${isActive("/admin-dashboard/leaves")}`} to="/admin-dashboard/leaves">
              <span className="nav-icon">📩</span> Leave Requests
            </Link>
          </div>
        </nav>
      </aside>

      <main className="main-viewport">
        <Navbar role="Admin" />
        
        <div className="scrollable-content p-4">
       
          <div className="stats-grid mb-4">
              <TotalEmployees />
              <ActiveEmployees />
              <PendingLeaves />
          </div>

          <div className="row g-4">
            <div className="col-12">
               <div className="glass-panel">
                  <PendingRequests />
               </div>
            </div>
          </div>
        
          <div className="mt-4 outlet-container">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;