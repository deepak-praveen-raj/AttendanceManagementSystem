import { useState, useEffect } from "react";
import { getDashboardStats } from "../api";
import "./HomePage.css";

function HomePage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    absentToday: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
    }
  };

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <div className="dashboard-cards">
        <div className="card total">
          <h3>Total Students</h3>
          <p>{stats.totalStudents}</p>
        </div>

        <div className="card present">
          <h3>Present Today</h3>
          <p>{stats.presentToday}</p>
        </div>

        <div className="card absent">
          <h3>Absent Today</h3>
          <p>{stats.absentToday}</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
