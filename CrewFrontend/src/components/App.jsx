
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import '../styles/App.css'

import EmpDashboard from './EmpDashboard';
import Signup from './SignUp';
import Login from "./Login";
import Dashboard from "./Dashboard";
import EmployeeList from "./EmployeeList";
import EmployeeForm from "./AddEmployee";
import PaymentList from "./PaymentList";
import AddPayment from "./AddPayment";
import LeaveRequests from "./LeaveRequests";

import EmpHome from "./EmpHome";
import EmpProfile from "./EmpProfile";
import PaymentHistory from "./PaymentHistory";
import LeaveRecords from "./LeaveRecords";
import ApplyLeave from "./ApplyLeave";
import About from "./About";


function App() {
    return (
       <Router>
  <Routes>
    {/* Public Routes */}
    <Route path="/" element={<About/>}/>
    <Route path="/signup" element={<Signup />} />
    <Route path="/login" element={<Login />} />

    {/* Employee Dashboard with Nested Routes */}
    <Route path="/emp-dashboard" element={<EmpDashboard />}>
      <Route index element={<EmpHome />} />
      <Route path="profile" element={<EmpProfile />} />
      <Route path="salary" element={<PaymentHistory />} />
      <Route path="leaves-record" element={<LeaveRecords />} />
      <Route path="apply-leave" element={<ApplyLeave />} />
    </Route>

    {/* Admin Dashboard with Nested Routes */}
    <Route path="/admin-dashboard" element={<Dashboard />}>
      <Route path="employees" element={<EmployeeList />} />
      <Route path="add-employee" element={<EmployeeForm />} />
      <Route path="payments" element={<PaymentList />} />
      <Route path="add-payment" element={<AddPayment />} />
      <Route path="leaves" element={<LeaveRequests />} />
    </Route>
  </Routes>
</Router>

    );
}

export default App;


