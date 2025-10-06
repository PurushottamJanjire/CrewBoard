// src/components/EmpHome.jsx
import "../styles/EmpHome.css";

function EmpHome({ employee }) {
  return (
    <div className="emp-home-page">
      <h2>Welcome, {employee?.name || "Employee"}!</h2>
      <div className="emp-overview card p-4">
        <p><strong>Department:</strong> {employee?.department || "-"}</p>
        <p><strong>Salary:</strong> ${employee?.salary || "-"}</p>
        <p><strong>Joining Date:</strong> {employee?.date_of_join || "-"}</p>
        <p><strong>Phone:</strong> {employee?.phone || "-"}</p>
        <p><strong>Address:</strong> {employee?.address || "-"}</p>
      </div>
    </div>
  );
}

export default EmpHome;
