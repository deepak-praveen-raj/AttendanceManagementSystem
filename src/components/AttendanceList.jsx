import { useEffect, useState } from "react";
import axios from "axios";

function AttendanceList() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/attendance")
      .then((res) => setRecords(res.data))
      .catch((err) => console.error("Error fetching attendance:", err));
  }, []);

  return (
    <div>
      <h2>Attendance Records</h2>
      <table border="1" cellPadding="8" style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th>ID</th><th>Student</th><th>Date</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.student?.name}</td>
              <td>{r.date}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceList;
