import React, { useEffect, useState } from "react";
import axios from "axios";

function ActiveEmployees() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const fetchActive = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/employee", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setActive(res.data.length);
      } catch (err) {
        console.error("Error fetching active employees:", err);
      }
    };
    fetchActive();
  }, []);

  return (
    <div className="card shadow-sm text-center p-3">
      <h5>🏢 Active Employees</h5>
      <h3>{active}</h3>
    </div>
  );
}

export default ActiveEmployees;
