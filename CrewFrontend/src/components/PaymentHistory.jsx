// src/components/PaymentHistory.jsx
import "../styles/PaymentHistory.css";

function PaymentHistory({ payments }) {
  return (
    <div className="payment-history-page">
      <h3 className="mb-4 text-center">Payment History</h3>
      <div className="card table-card p-3">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, idx) => (
              <tr key={idx}>
                <td>{p.month}</td>
                <td>${p.amount}</td>
                <td>{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentHistory;
