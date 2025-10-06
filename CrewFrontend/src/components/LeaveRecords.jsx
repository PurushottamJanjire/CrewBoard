// src/components/LeaveRecords.jsx
import "../styles/LeaveRecords.css";

function LeaveRecords({ leaves }) {
  return (
    <div className="leave-records-page">
      <h3 className="text-center mb-4">Leave Records</h3>
      <div className="card table-card p-3">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((l, idx) => (
              <tr key={idx}>
                <td>{l.type}</td>
                <td>{l.start_date}</td>
                <td>{l.end_date}</td>
                <td>{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveRecords;
