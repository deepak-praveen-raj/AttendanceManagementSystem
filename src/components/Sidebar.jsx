import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaUserGraduate, FaClipboardCheck, FaBars } from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={collapsed ? "sidebar collapsed" : "sidebar"}>
      <div className="sidebar-header">
        <h2 className="sidebar-title">{!collapsed && "Attendance"}</h2>
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          <FaBars />
        </button>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
          <FaHome className="icon" /> {!collapsed && "Dashboard"}
        </NavLink>
        <NavLink to="/students" className={({ isActive }) => isActive ? "active" : ""}>
          <FaUserGraduate className="icon" /> {!collapsed && "Students"}
        </NavLink>
        <NavLink to="/attendance" className={({ isActive }) => isActive ? "active" : ""}>
          <FaClipboardCheck className="icon" /> {!collapsed && "Attendance"}
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
