import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import StudentPage from "./pages/StudentPage";
import AttendancePage from "./pages/AttendancePage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/students" element={<StudentPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
