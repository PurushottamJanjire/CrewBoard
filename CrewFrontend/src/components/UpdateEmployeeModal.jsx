import { useState, useEffect } from "react";
import axios from "axios";
import { Modal } from "react-bootstrap";
import "../styles/UpdateEmpModal.css"; 

function UpdateEmployeeModal({ show, onHide, employeeToUpdate, onUpdateSuccess }) {
  const [employee, setEmployee] = useState({
    id: "", name: "", fname: "", lname: "", email: "", department: "", 
    salary: "", date_of_join: "", phone: "", address: "",
    dob: "", pan: "", acno: "", ifsc: ""
  });
  
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (employeeToUpdate) {
      setEmployee(employeeToUpdate);
    }
  }, [employeeToUpdate]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      if (!employee.id) {
        setMessage("Error: Employee ID missing.");
        return;
      }
      
      await axios.put(`http://localhost:8081/api/employee/update/${employee.id}`, employee, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("Employee updated successfully!");
      setTimeout(() => {
        onUpdateSuccess();
        onHide();
        setMessage("");
      }, 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error updating employee.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered contentClassName="modal-content-glass">
      <div className="modal-header-custom">
        <div>
          <h4 className="mb-0 fw-bold">Update Employee Details</h4>
          <small className="text-light-50">Modify official credentials for ID: {employee.id}</small>
        </div>
        <button className="close-x" onClick={onHide}>&times;</button>
      </div>

      <Modal.Body className="modal-body-custom">
        {message && (
          <div className={`alert-glass ${message.includes("Error") ? "err" : "succ"}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {[
              { label: "First Name", name: "fname", type: "text" },
              { label: "Last Name", name: "lname", type: "text" },
              { label: "User Name", name: "name", type: "text" },
              { label: "Email Address", name: "email", type: "email" },
              { label: "Department", name: "department", type: "text" },
              { label: "Salary", name: "salary", type: "number" },
              { label: "Joining Date", name: "date_of_join", type: "date" },
              { label: "Phone", name: "phone", type: "tel" },
              { label: "Birth Date", name: "dob", type: "date" },
              { label: "Account No", name: "acno", type: "text" },
              { label: "PAN No", name: "pan", type: "text" },
              { label: "IFSC No", name: "ifsc", type: "text" }
            ].map((field) => (
              <div className="col-md-6" key={field.name}>
                <label className="glass-label">{field.label}</label>
                <input
                  className="glass-input"
                  {...field}
                  value={employee[field.name] || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
            <div className="col-12">
              <label className="glass-label">Residential Address</label>
              <textarea
                className="glass-input"
                name="address"
                rows="2"
                value={employee.address || ""}
                onChange={handleChange}
                required
              ></textarea>
            </div>
          </div>

          <div className="modal-footer-custom mt-4">
            <button type="button" className="btn-glass-cancel" onClick={onHide}>
              Cancel
            </button>
            <button type="submit" className="btn-glass-submit" disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm"></span> : "Update Details"}
            </button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default UpdateEmployeeModal;