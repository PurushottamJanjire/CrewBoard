import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../styles/EmployeeList.css";
import UpdateEmployeeModal from "./UpdateEmployeeModal";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const colors = [
  "#fc2323", 
  "#04cbbe",
  "#45B7D1",
  "#e42cbf",
  "#f8c90c", 
  "#e8f007", 
  "#9B59B6", 
  "#3498DB", 
  "#E67E22",
  "#2ECC71" 
];

  const fetchEmployees = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/employee", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(response.data);
      setError("");
    } catch (err) {
      setError(err.response?.data || err.message);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:8081/api/employee/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchEmployees();
      } catch (err) {
        alert("Error deleting employee: " + err.message);
      }
    }
  };


  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-4 fade-in">
      <div className="glass-header mb-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h3 className="fw-bold text-white mb-0">Team Directory</h3>
            <span className="glass-badge">{employees.length} Total Members</span>
          </div>
          
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search by name or dept..." 
              className="glass-search-input"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {error && <div className="alert-glass err">{error}</div>}

      <div className="row g-4">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((emp) => (
            <div className="col-12 col-md-6 col-lg-4" key={emp.id}>
              <div className="emp-glass-card" >
                <div className="card-top-info" >
                  <div className="emp-avatar-large" style={{background:colors[Math.floor(Math.random() * 9) + 1],color:"white"}}>
                    {emp.fname.charAt(0).toUpperCase()}
                  </div>
                  <div className="ms-3">
                    <h5 className="text-white fw-bold mb-0">{"#"+emp.id+" "+emp.fname+" "+emp.lname}</h5>
                    <span className="dept-tag">{emp.department}</span>  
                     
                  </div>
                </div>

                <div className="emp-contact-grid mt-4">
                  <div className="contact-item">
                    <label>Email</label>
                    <p>{emp.email}</p>
                  </div>
                  <div className="contact-item">
                    <label>Phone</label>
                    <p>{emp.phone}</p>
                  </div>
                  <div className="contact-item">
                    <label>Salary</label>
                    <p>₹{emp.salary}</p>
                  </div>
                  <div className="contact-item">
                    <label>Joined</label>
                    <p>{new Date(emp.date_of_join).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="emp-card-actions mt-4">
                  <button
                    className="btn-glass-edit"
                    onClick={() => {
                      setSelectedEmployee(emp);
                      setShowUpdateModal(true);
                    }}
                  >
                    Update Profile
                  </button>
                  <button
                    className="btn-glass-delete"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h5 className="text-muted">No employees found in the directory.</h5>
          </div>
        )}
      </div>

      <UpdateEmployeeModal
        show={showUpdateModal}
        onHide={() => setShowUpdateModal(false)}
        employeeToUpdate={selectedEmployee}
        onUpdateSuccess={fetchEmployees}
      />
    </div>
  );
}

export default EmployeeList;