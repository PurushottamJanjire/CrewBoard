import { useState } from "react";
import axios from "axios";
import "../styles/PaymentList.css";

function PaymentList() {
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8081/api/user/all-pays", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPayments(response.data);
        console.log(payments);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="payment-list">
      <h3>Employee Payments</h3>
      <button className="btn btn-outline-info mb-3" onClick={fetchPayments}>
        Load Payments
      </button>
      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-secondary">
            <tr>
              <th>Pay ID</th>
              <th>Employee</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
          
            {payments.map((pay) => (
              <tr key={pay.payId}>
                <td>{pay.payId}</td>
                <td>{pay.employee.name}</td>
                <td>{pay.netSal}</td>
                <td>{pay.payMethod}</td>
                <td>{pay.payDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentList;
