import Navbar from './Navbar';
import LeaveRecords from './LeaveRecords';
import { Outlet } from "react-router-dom";


function EmpDashboard(){
    
    return(
        <>
        <Navbar role="Employee"/>
         <div className="dashboard-container d-flex">
      
      <aside className="sidebar d-flex flex-column p-3">
        <h2 className="sidebar-brand">CrewBoard</h2>
        <ul className="nav flex-column mt-4">
          <li className="nav-item">
            <a href="/admin-dashboard/employees" className="nav-link">Employees</a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/add-employee" className="nav-link">Add Employee</a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/payments" className="nav-link">Payments</a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/add-payment" className="nav-link">Add Payment</a>
          </li>
          <li className="nav-item">
            <a href="/admin-dashboard/leaves" className="nav-link">Leave Requests</a>
          </li>
        </ul>
      </aside>

    
      <main className="main-content flex-grow-1">   
        <div className="content p-4">
           
          <Outlet/>
        </div>
      </main>
    </div>
        </>
    )
}
export default EmpDashboard;