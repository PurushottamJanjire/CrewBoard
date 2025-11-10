import { useState,useEffect } from "react";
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
        setError("Failed to fetch Pay records.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  if (loading) return <p className="text-center">Loading leave records...</p>;
  if (error) return <p className="text-center text-danger">{error}</p>;

 

  return (
    <div className="payment-history-page">
      <h3 className="mb-4 text-center">Payment History</h3>
      <div className="card table-card p-3">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Pay-Date</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Remark</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, idx) => (
              <tr key={idx}>
                <td>{p.payDate}</td>
                <td>${p.netSal}</td>
                <td>{p.payMethod}</td>
                <td>{p.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentHistory;
