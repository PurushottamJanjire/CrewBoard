import React, { useEffect, useState } from "react";
import axios from "axios";

function PendingLeaves() {
  const [pending, setPending] = useState(0);

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8081/api/leave/user/get-all-leaves", {
          headers: { Authorization: `Bearer ${token}` },
        });
        let cnt=0;
        res.data.forEach(element => {
            if(element.status=="Unchecked")
          cnt++;
        });
       setPending(cnt);
      } catch (err) {
        console.error("Error fetching pending leaves:", err);
      }
    };
    fetchPending();
  }, []);

  return (
    <div className="card shadow-sm text-center p-3">
      <h5>🌴 Pending Leave Requests</h5>
      <h3>{pending}</h3>
    </div>
  );
}

export default PendingLeaves;
