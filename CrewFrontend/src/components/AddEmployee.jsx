import { useState } from "react";
import axios from "axios";
import "../styles/EmployeeForm.css";

function EmployeeForm() {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    salary: "",
    date_of_join: "",
    phone: "",
    address: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8081/api/employee", employee, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Employee added successfully!");
      setEmployee({
        name: "",
        email: "",
        department: "",
        salary: "",
        date_of_join: "",
        phone: "",
        address: "",
      });
    } catch (err) {
      setMessage("Error adding employee.");
    }
  };

  return (
    <div className="employee-form-page d-flex align-items-center justify-content-center">
      <form className="employee-form glass-card p-5" onSubmit={handleSubmit}>
        <h2 className="text-center mb-4">Add New Employee</h2>
        {message && <p className="text-center message">{message}</p>}
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={employee.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={employee.email}
              onChange={handleChange}
              placeholder="Enter employee email"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Department</label>
            <input
              type="text"
              className="form-control"
              name="department"
              value={employee.department}
              onChange={handleChange}
              placeholder="Department name"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Salary</label>
            <input
              type="number"
              className="form-control"
              name="salary"
              value={employee.salary}
              onChange={handleChange}
              placeholder="Enter salary"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Joining Date</label>
            <input
              type="date"
              className="form-control"
              name="date_of_join"
              value={employee.date_of_join}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Phone</label>
            <input
              type="text"
              className="form-control"
              name="phone"
              value={employee.phone}
              onChange={handleChange}
              placeholder="Phone number"
              required
            />
          </div>
          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea
              className="form-control"
              name="address"
              value={employee.address}
              onChange={handleChange}
              rows="3"
              placeholder="Enter address"
              required
            ></textarea>
          </div>
        </div>
        <div className="text-center mt-4">
          <button type="submit" className="btn btn-glass">
            Add Employee
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
