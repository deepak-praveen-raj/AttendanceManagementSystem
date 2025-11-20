import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { FaHome, FaUserGraduate, FaClipboardList, FaBars } from "react-icons/fa";

function Navbar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="top-section">
        <h2 className="logo">{collapsed ? "AMS" : "Attendance"}</h2>
        <button className="menu-btn" onClick={() => setCollapsed(!collapsed)}>
          <FaBars />
        </button>
      </div>

      <nav className="nav-links">
        <NavLink to="/" className="nav-item">
          <FaHome className="icon" />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink to="/students" className="nav-item">
          <FaUserGraduate className="icon" />
          {!collapsed && <span>Students</span>}
        </NavLink>

        <NavLink to="/attendance" className="nav-item">
          <FaClipboardList className="icon" />
          {!collapsed && <span>Attendance</span>}
        </NavLink>
      </nav>
    </div>
  );
}

export default Navbar;
