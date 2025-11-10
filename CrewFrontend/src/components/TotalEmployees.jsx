import React, { useEffect, useState } from "react";
import axios from "axios";

function TotalEmployees() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/employee", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCount(res.data.length);
      } catch (err) {
        console.error("Error fetching total employees:", err);
      }
    };
    fetchCount();
  }, []);

  return (
    <div className="card shadow-sm text-center p-3">
      <h5>👥 Total Employees</h5>
      <h3>{count}</h3>
    </div>
  );
}

export default TotalEmployees;
