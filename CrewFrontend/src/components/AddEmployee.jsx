import { useState } from "react";
import axios from "axios";
import "../styles/AddEmployee.css";

function EmployeeForm() {
  const initialFormState = {
    name: "", fname: "", lname: "", email: "", department: "", salary: "",
    date_of_join: "", phone: "", address: "",
    dob: "", pan: "", acno: "", ifsc: ""
  };

  const [employee, setEmployee] = useState(initialFormState);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); 
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setMessage("");
    setEmployee(initialFormState); 
  };

  const validateForm = () => {
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(employee.phone)) {
      setMessage("Error: Please enter a valid 10-digit phone number.");
      return false;
    }

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(employee.pan.toUpperCase())) {
      setMessage("Error: Invalid PAN Card format (e.g., ABCDE1234F).");
      return false;
    }

    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!ifscRegex.test(employee.ifsc.toUpperCase())) {
      setMessage("Error: Invalid IFSC Code format (e.g., SBIN0001234).");
      return false;
    }

    const birthDate = new Date(employee.dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    if (age < 18) {
      setMessage("Error: Employee must be at least 18 years old.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true); 
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8081/api/employee", employee, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 10000
      });
      setMessage("Employee added successfully!");
      setTimeout(() => closeModal(), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding employee.");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <>
      <div className="nav-link-custom" onClick={openModal} style={{ cursor: 'pointer' }}>
        <span className="nav-icon">➕</span> Add Employee
      </div>

      {showModal && (
        <div className="custom-modal-overlay">
          <div className="modal-content-glass animate-zoom">
            <div className="modal-header-custom">
              <div>
                <h4 className="mb-0 fw-bold">Add New Employee</h4>
                <small className="text-light-50">Enter the official credentials and details</small>
              </div>
              <button className="close-x" onClick={closeModal}>&times;</button>
            </div>

            <div className="modal-body-custom">
              

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  {[
                    { label: "First Name", name: "fname", type: "text", placeholder: "John", minLength: 2 },
                    { label: "Last Name", name: "lname", type: "text", placeholder: "Wick", minLength: 1 },
                    { label: "User Name", name: "name", type: "text", placeholder: "john_wick", minLength: 3 },
                    { label: "Email Address", name: "email", type: "email", placeholder: "john@crewboard.com" },
                    { label: "Department", name: "department", type: "text", placeholder: "Engineering" },
                    { label: "Salary", name: "salary", type: "number", placeholder: "0.00", min: "0" },
                    { label: "Joining Date", name: "date_of_join", type: "date" },
                    { label: "Phone", name: "phone", type: "tel", placeholder: "9876543210" },
                    { label: "Birth Date", name: "dob", type: "date" },
                    { label: "Account No", name: "acno", type: "text", placeholder: "Bank A/C Number", minLength: 9 },
                    { label: "PAN No", name: "pan", type: "text", placeholder: "ABCDE1234F" },
                    { label: "IFSC No", name: "ifsc", type: "text", placeholder: "SBIN000..." }
                  ].map((field) => (
                    <div className="col-md-6" key={field.name}>
                      <label className="glass-label">{field.label}</label>
                      <input
                        className="glass-input"
                        {...field}
                        value={employee[field.name]}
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
                      value={employee.address}
                      onChange={handleChange}
                      required
                      minLength={10}
                    ></textarea>
                  </div>
                </div>
                {message && (
                <div className={`alert-glass ${message.includes("Error") ? "err" : "succ"}`}>
                  {message}
                </div>
              )}
                <div className="modal-footer-custom mt-4">
                  <button type="button" className="btn-glass-cancel" onClick={closeModal}>Cancel</button>
                  <button type="submit" className="btn-glass-submit" disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm"></span> : "Save Employee"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EmployeeForm;