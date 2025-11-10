import { useState } from "react";
import axios from "axios";
import "../styles/EmployeeList.css";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/employee", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(response.data);
      setError("");
    } catch (err) {
      setError(err.response ? err.response.data : err.message);
    }
  };

  return (
    <div className="employee-list">
      <h3 className="mb-3">Employees</h3>
      <button className="btn btn-outline-primary mb-3" onClick={fetchEmployees}>
        Load Employees
      </button>
      {error && <p className="text-danger">{error}</p>}

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <td>Id</td>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Joining Date</th>
              <th>Phone</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.salary}</td>
                <td>{emp.date_of_join}</td>
                <td>{emp.phone}</td>
                <td>{emp.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeList;
