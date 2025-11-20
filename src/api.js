const BASE_URL = "http://localhost:8080/api";

// STUDENTS
export async function getStudents() {
  const res = await fetch(`${BASE_URL}/students`);
  return res.json();
}

export async function addStudent(student) {
  const res = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return res.json();
}

// ATTENDANCE
export async function getAttendance() {
  const res = await fetch(`${BASE_URL}/attendance`);
  return res.json();
}

export async function markAttendance(attendance) {
  const res = await fetch(`${BASE_URL}/attendance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(attendance),
  });
  return res.json();
}

export async function getDashboardStats() {
  const res = await fetch("http://localhost:8080/api/dashboard/stats");
  return res.json();
}

