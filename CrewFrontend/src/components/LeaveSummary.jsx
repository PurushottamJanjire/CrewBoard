// src/components/LeaveSummary.jsx
import { useEffect, useState } from "react";
import axios from "axios";

function LeaveSummary() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:8081/api/emp/leave-summary", { headers });
        setSummary(res.data);
      } catch (err) {
        console.error("Error fetching leave summary:", err);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="card p-3 shadow-sm border-0 h-100">
      <h5 className="card-title mb-3 text-success">Leave Summary (This Month)</h5>
      {!summary ? (
        <p>Loading...</p>
      ) : (
        <>
          <p><strong>Total Leaves Taken:</strong> {summary.totalLeaves}</p>
          <p><strong>Approved:</strong> {summary.approved}</p>
          <p><strong>Pending:</strong> {summary.pending}</p>
          <p><strong>Rejected:</strong> {summary.rejected}</p>
        </>
      )}
    </div>
  );
}

export default LeaveSummary;
