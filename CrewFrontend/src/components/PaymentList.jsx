import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/PaymentList.css";

function PaymentList() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/user/all-pays", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPayments(response.data);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="payment-records-container fade-in">
      <div className="records-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-white mb-1">Payroll History</h3>
          <p className="text-light-50">View and track all processed employee disbursements</p>
        </div>
        <div className="payment-icon-box">
          <i className="bi bi-shield-check text-success me-2"></i>
          <span className="text-light-50 small">Secure Transactions</span>
        </div>
      </div>

      {loading ? (
        <div className="loader-box">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : (
        <div className="glass-panel overflow-hidden">
          <div className="table-responsive">
            <table className="custom-glass-table">
              <thead>
                <tr>
                  <th>Ref ID</th>
                  <th>Employee Details</th>
                  <th>Amount</th>
                  <th>Pay Method</th>
                  <th className="text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.length > 0 ? (
                  payments.map((pay) => (
                    <tr key={pay.payId}>
                      <td className="text-muted small">#{pay.payId}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="pay-avatar me-3">
                            {pay.employee.name.charAt(0)}
                          </div>
                          <div className="emp-name-stack">
                            <span className="d-block fw-bold text-white">{pay.employee.fname+" "+pay.employee.lname}</span>
                            <small className="text-light-50">{pay.payDate}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="amount-text">₹{pay.netSal.toLocaleString()}</span>
                      </td>
                      <td>
                        <div className="method-tag">
                          <i className="bi bi-credit-card me-2"></i>
                          {pay.payMethod}
                        </div>
                      </td>
                      <td className="text-center">
                        <span className="status-pill status-approved">Success</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">
                      No payment data found in the system.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentList;