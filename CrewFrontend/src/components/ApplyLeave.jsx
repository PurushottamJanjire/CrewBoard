// src/components/ApplyLeave.jsx
import { useState } from "react";
import axios from "axios";
import "../styles/ApplyLeave.css";

function ApplyLeave() {
  const [form, setForm] = useState({ type: "", startDate: "", endDate: "", reason: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8081/api/leave/employee/request", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMsg("Leave applied successfully!");
      setForm({ type: "", startDate: "", endDate: "", reason: "" });
    } catch {
      setMsg("Error applying leave.");
    }
  };

  return (
    <div className="apply-leave-page d-flex justify-content-center">
      <form className="apply-leave-form glass-card p-4" onSubmit={handleSubmit}>
        <h3 className="text-center mb-4">Apply for Leave</h3>
        {msg && <p className="text-center message">{msg}</p>}
        <div className="form-group mb-3">
          <label>Leave Type</label>
          <input type="text" name="type" className="form-control" value={form.type} onChange={handleChange} required />
        </div>
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label>Start Date</label>
            <input type="date" name="startDate" className="form-control" value={form.startDate} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label>End Date</label>
            <input type="date" name="endDate" className="form-control" value={form.endDate} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-group mb-3">
          <label>Reason</label>
          <textarea name="reason" className="form-control" rows="3" value={form.reason} onChange={handleChange}></textarea>
        </div>
        <div className="text-center">
          <button className="btn btn-glass" type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default ApplyLeave;
