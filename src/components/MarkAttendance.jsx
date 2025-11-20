import { useState } from "react";
import axios from "axios";

function MarkAttendance() {
  const [attendance, setAttendance] = useState({
    studentId: "",
    date: "",
    status: "Present"
  });

  const handleChange = (e) => {
    setAttendance({ ...attendance, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/attendance", attendance)
      .then(() => {
        alert("Attendance marked successfully!");
        setAttendance({ studentId: "", date: "", status: "Present" });
      })
      .catch((err) => console.error("Error marking attendance:", err));
  };

  return (
    <div>
      <h2>Mark Attendance</h2>
      <form onSubmit={handleSubmit}>
        <input name="studentId" value={attendance.studentId} placeholder="Student ID" onChange={handleChange} required />
        <input name="date" type="date" value={attendance.date} onChange={handleChange} required />
        <select name="status" value={attendance.status} onChange={handleChange}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MarkAttendance;
