import {
  FaShieldAlt,
  FaChartLine,
  FaKey,
  FaFileAlt,
  FaExclamationTriangle,
  FaChartBar,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

function Sidebar({ onLogout }) {
  const menuItems = [
    { label: "Dashboard", icon: <FaChartLine />, active: true },
    { label: "Readiness", icon: <FaShieldAlt /> },
    { label: "PQC Keys", icon: <FaKey /> },
    { label: "Audit Logs", icon: <FaFileAlt /> },
    { label: "Risk Reports", icon: <FaExclamationTriangle /> },
    { label: "Analytics", icon: <FaChartBar /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="brand-card">
          <div className="brand-logo">QS</div>

          <div className="brand-text">
            <h2>QuantumShield</h2>
            <p>PQC Command Center</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`nav-item ${item.active ? "active" : ""}`}
              type="button"
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="user-card">
          <div className="user-avatar">
            <FaUserCircle />
          </div>

          <div className="user-meta">
            <strong>Admin User</strong>
            <span>Security Architect</span>
          </div>
        </div>

        <button className="logout-btn" onClick={onLogout} type="button">
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;