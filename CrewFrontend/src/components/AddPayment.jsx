import { useState } from "react";
import axios from "axios";
import "../styles/AddPayment.css";

function AddPayment() {
  const [form, setForm] = useState({ employee: "", netSal: "", payMethod: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     const payload = {
      ...form,
      employee: { id: form.employee }
    };
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8081/user/create", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Payment added successfully!");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="add-payment">
      <h3>Add Payment</h3>
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Employee ID</label>
          <input type="number" name="employee" className="form-control" onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Salary</label>
          <input type="number" name="netSal" className="form-control" onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Payment Method</label>
          <select name="payMethod" className="form-select" onChange={handleChange} required>
            <option value="">Select</option>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>
        <div className="col-12">
          <button className="btn btn-success" type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default AddPayment;
