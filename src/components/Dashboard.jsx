import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Dashboard() {
  const attendanceData = {
    labels: ["John", "Emma", "Sophia", "Liam", "Noah"],
    datasets: [
      {
        label: "Attendance %",
        data: [90, 75, 85, 60, 95],
        backgroundColor: "#0d6efd"
      }
    ]
  };

  const attendanceSummary = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        data: [120, 30],
        backgroundColor: ["#0d6efd", "#ffc107"]
      }
    ]
  };

  return (
    <div className="dashboard-page">
      {/* Cards */}
      <div className="cards-container">
        <div className="card">
          <h3>Total Students</h3>
          <p>150</p>
        </div>
        <div className="card">
          <h3>Present Today</h3>
          <p>120</p>
        </div>
        <div className="card">
          <h3>Absent Today</h3>
          <p>30</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-container">
        <div className="chart-card">
          <h3>Attendance % per Student</h3>
          <Bar data={attendanceData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
        <div className="chart-card">
          <h3>Attendance Summary</h3>
          <Doughnut data={attendanceSummary} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
