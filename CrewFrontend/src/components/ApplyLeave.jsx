import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/ApplyLeave.css";

function ApplyLeave() {
  const [summary, setSummary] = useState(null);
  const [form, setForm] = useState({ type: "", startDate: "", endDate: "", reason: "" });
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

   useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:8081/api/leave/employee/leaves-summary", { headers });
        setSummary(res.data);
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching leave summary:", err);
      }
    };
    fetchSummary();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8081/api/leave/employee/request", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMsg("Leave applied successfully!");
      setIsError(false);
      setForm({ type: "", startDate: "", endDate: "", reason: "" });
    } catch {
      setMsg("Error applying leave. Please try again.");
      setIsError(true);
    }
  };

  return (
    <div className="apply-leave-page container py-5 fade-in">
      <div className="d-flex justify-content-center">
        <form className="apply-leave-form glass-card-form p-5" onSubmit={handleSubmit}>
          <div className="text-center mb-4">
            <span style={{fontSize: '2.5rem'}}>apply-leave-page</span>
            <p className="text-light-50">Please fill in the details for your leave application</p>
            <p  className="text-danger ">Your {2-summary?.Paid} paid and {2-summary?.Casual} casual leaves are remaining.</p>
          </div>

          <div className="form-group mb-4">
            <label className="glass-label">Leave Type</label>
            <input 
              type="text" 
              name="type" 
              placeholder="e.g. Annual, Sick, Personal"
              className="glass-input" 
              value={form.type} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="row g-4 mb-4">
            <div className="col-md-6">
              <label className="glass-label">Start Date</label>
              <input 
                type="date" 
                name="startDate" 
                className="glass-input custom-date-input" 
                value={form.startDate} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="col-md-6">
              <label className="glass-label">End Date</label>
              <input 
                type="date" 
                name="endDate" 
                className="glass-input custom-date-input" 
                value={form.endDate} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-group mb-4">
            <label className="glass-label">Reason</label>
            <textarea 
              name="reason" 
              className="glass-input" 
              rows="4" 
              placeholder="Provide a brief explanation..."
              value={form.reason} 
              onChange={handleChange}
            ></textarea>
          </div>
          {msg && (
            <div className={`alert-glass ${isError ? 'err' : 'succ'} mb-4 text-center`}>
              {msg}
            </div>
          )}

          <div className="text-center mt-5">
            <button className="btn-glass-submit w-100 py-3" type="submit">
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplyLeave;