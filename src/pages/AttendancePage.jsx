import { useState, useEffect } from "react";
import { getStudents, getAttendance, markAttendance } from "../api";
import "./AttendancePage.css";

function AttendancePage() {
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [status, setStatus] = useState("Present");

  useEffect(() => {
    fetchStudents();
    fetchAttendanceRecords();
  }, []);

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  const fetchAttendanceRecords = async () => {
    try {
      const data = await getAttendance();
      setAttendanceRecords(data);
    } catch (err) {
      console.error("Error fetching attendance:", err);
    }
  };

  const handleMarkAttendance = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;

    try {
      await markAttendance({
        student: { id: selectedStudent },
        status,
      });
      setSelectedStudent("");
      setStatus("Present");
      fetchAttendanceRecords();
    } catch (err) {
      console.error("Error marking attendance:", err);
    }
  };

  return (
    <div className="attendance-page">
      <div className="attendance-container">
        <form onSubmit={handleMarkAttendance} className="attendance-form">
          <h3>Mark Attendance</h3>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button type="submit">Mark Attendance</button>
        </form>

        <div className="attendance-table">
          <h3>Attendance Records</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{record.student.name}</td>
                  <td>{record.status}</td>
                  <td>{record.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AttendancePage;
