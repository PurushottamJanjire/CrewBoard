import { useState } from "react";
import axios from "axios";
import "../styles/EmpProfile.css";

function EmpProfile({ employee }) {
  const [form, setForm] = useState({ ...employee });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:8081/api/employee/${form.id}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMsg("Profile updated successfully!");
    } catch {
      setMsg("Error updating profile.");
    }
  };

  return (
    <div className="emp-profile-page d-flex justify-content-center">
      <form className="emp-profile-form glass-card p-4" onSubmit={handleSubmit}>
        <h3 className="text-center mb-4">Edit Profile</h3>
        {msg && <p className="text-center message">{msg}</p>}
        <div className="form-group mb-3">
          <label>User Name</label>
          <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>First Name</label>
          <input type="text" name="fname" className="form-control" value={form.fname} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Last Name</label>
          <input type="text" name="lname" className="form-control" value={form.lname} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Email</label>
          <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Phone</label>
          <input type="text" name="phone" className="form-control" value={form.phone} onChange={handleChange} />
        </div>
        <div className="form-group mb-3">
          <label>Address</label>
          <textarea name="address" className="form-control" value={form.address} onChange={handleChange} rows="3" />
        </div>
        <div className="text-center">
          <button className="btn btn-glass" type="submit">Update</button>
        </div>
      </form>
    </div>
  );
}

export default EmpProfile;
