import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/PaymentHistory.css";

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:8081/api/emp/pay", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPayments(response.data);
      } catch (err) {
        setError("Failed to fetch pay records.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  if (loading) return (
    <div className="loader-box">
      <div className="spinner-border text-primary"></div>
      <p className="mt-2 text-light-50">Securing payment data...</p>
    </div>
  );

  return (
    <div className="payment-history-container fade-in">
      <div className="records-header mb-4">
        <h3 className="fw-bold text-white">Your Earnings</h3>
        <p className="text-light-50">Detailed history of salary disbursements and bonuses</p>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="table-responsive">
          <table className="custom-glass-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Net Salary</th>
                <th>Method</th>
                <th>Remark</th>
                <th className="text-center">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    No payment history available yet.
                  </td>
                </tr>
              ) : (
                payments.map((p, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="date-badge-glass">{p.payDate}</div>
                    </td>
                    <td>
                      <span className="salary-amount">₹{p.netSal?.toLocaleString()}</span>
                    </td>
                    <td>
                      <div className="pay-method-pill">
                        <i className={`bi ${p.payMethod === 'Cash' ? 'bi-cash-stack' : 'bi-bank'} me-2`}></i>
                        {p.payMethod}
                      </div>
                    </td>
                    <td>
                      <span className="remark-text">{p.remark || "Regular Salary"}</span>
                    </td>
                    <td className="text-center">
                      <button className="btn-download-icon">
                        <i className="bi bi-file-earmark-pdf"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PaymentHistory;