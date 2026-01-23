import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "../styles/AddPayment.css";

function AddPayment() {
  const [form, setForm] = useState({ employee: "", netSal: "", payMethod: "Bank Transfer" });
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [error, setError] = useState("");

  const fetchEmployees = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/employee", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(response.data);
    } catch (err) {
      setError(err.response?.data || err.message);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "employee") {
      const emp = employees.find((item) => item.id.toString() === value);
      setSelectedEmployee(emp);
      
      setForm({ ...form, employee: value, netSal: emp ? emp.salary : "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        employee: { id: form.employee }
      };
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8081/api/user/create-pay", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Payment added successfully!");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="add-payment glass-card p-4">
      <h3>Add Payment</h3>
      {error && <p className="text-danger">{error}</p>}
      
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Employee</label>
          <select 
            name="employee" 
            className="form-select" 
            onChange={handleChange} 
            required 
            value={form.employee}
          >
            <option value="" disabled>Select an Employee</option>
            {employees?.map((e) => (
              <option key={e.id} value={e.id}>
                {e.id} - {e.fname} {e.lname}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Net Salary</label>
          <input 
            type="number" 
            name="netSal" 
            className="form-control" 
            value={form.netSal} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Account Number</label>
          <input 
            type="text" 
            className="form-control bg-light" 
            value={selectedEmployee?.acno || "N/A"} 
            readOnly 
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">IFSC Code</label>
          <input 
            type="text" 
            className="form-control bg-light" 
            value={selectedEmployee?.ifsc || "N/A"} 
            readOnly 
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Payment Method</label>
          <select name="payMethod" className="form-select" onChange={handleChange} required value={form.payMethod}>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="UPI">UPI</option>
          </select>
        </div>

        <div className="col-12 mt-4">
          <button className="btn btn-success w-100" type="submit">Submit Payment</button>
        </div>
      </form>
    </div>
  );
}

export default AddPayment;