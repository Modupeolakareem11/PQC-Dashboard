import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import OverviewChart from "./components/OverviewChart";
import ActivityTable from "./components/ActivityTable";
import RiskPanel from "./components/RiskPanel";
import SecurityCarousel from "./components/SecurityCarousel";
import NetworkTopology from "./components/NetworkTopology";
import Footer from "./components/Footer";
import SystemHealth from "./components/SystemHealth";
import {
  FaShieldAlt,
  FaLock,
  FaKey,
  FaFileAlt,
  FaExclamationTriangle,
  FaChartBar,
  FaDatabase,
  FaSignOutAlt,
} from "react-icons/fa";

function StatCard({ title, value, change, icon, type }) {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>
        <div className="stat-badge">{change}</div>
      </div>

      <div className="stat-body">
        <h3>{value}</h3>
        <p>{title}</p>
      </div>
    </div>
  );
}

function Sidebar({ onLogout }) {
  const navItems = [
    { label: "Dashboard", icon: <FaChartBar />, active: true },
    { label: "Readiness", icon: <FaShieldAlt /> },
    { label: "PQC Keys", icon: <FaKey /> },
    { label: "Audit Logs", icon: <FaFileAlt /> },
    { label: "Risk Reports", icon: <FaExclamationTriangle /> },
    { label: "Analytics", icon: <FaChartBar /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-brand">
          <div className="brand-badge">QS</div>
          <div>
            <h2>QuantumShield</h2>
            <p>PQC Command Center</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${item.active ? "active" : ""}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="sidebar-avatar">●</div>
          <div>
            <h4>Admin User</h4>
            <p>Security Architect</p>
          </div>
        </div>

        <button className="sidebar-logout" onClick={onLogout}>
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
}

function LoginPage({ onLogin, error }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-badge">QS</div>
          <div>
            <h1>QuantumShield</h1>
            <p>Post-Quantum Security Operations Platform</p>
          </div>
        </div>

        <div className="auth-text">
          <h2>Admin Login</h2>
          <p>
            Access the enterprise PQC migration dashboard for cryptographic
            readiness, audit visibility, risk reporting, and quantum-safe asset
            monitoring.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="login-btn">
            Login to Dashboard
          </button>
        </form>

        <div className="demo-box">
          <h4>Demo Login</h4>
          <p>
            <strong>Email:</strong> admin@quantumshield.com
          </p>
          <p>
            <strong>Password:</strong> pqc12345
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleLogin = (email, password) => {
    if (
      email.trim().toLowerCase() === "admin@quantumshield.com" &&
      password === "pqc12345"
    ) {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid login details. Please use the demo credentials.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginError("");
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} error={loginError} />;
  }

  return (
    <div className="dashboard-shell">
      <Sidebar onLogout={handleLogout} />

      <main className="dashboard-main">
        <Header />

        <section className="hero-panel">
          <div className="hero-left">
            <span className="hero-tag">Enterprise PQC Command Center</span>
            <h1>QuantumShield Qatar Dashboard</h1>
            <p>
              Monitor quantum-readiness posture, cryptographic migration
              progress, ML-KEM / ML-DSA key deployment, legacy RSA / ECC
              exposure, audit trails, and risk reporting across enterprise
              systems.
            </p>
          </div>

          <div className="hero-right">
            <div className="hero-metric">
              <span>Threat Level</span>
              <strong>Moderate</strong>
            </div>

            <div className="hero-metric">
              <span>PQC Protected Assets</span>
              <strong>94</strong>
            </div>

            <div className="hero-metric">
              <span>Critical Risks</span>
              <strong>03</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <StatCard
            title="Quantum Readiness Score"
            value="82%"
            change="+6.4%"
            icon={<FaShieldAlt />}
            type="success"
          />
          <StatCard
            title="RSA Assets Found"
            value="246"
            change="-18"
            icon={<FaLock />}
            type="warning"
          />
          <StatCard
            title="ECC Assets Found"
            value="118"
            change="-9"
            icon={<FaKey />}
            type="warning"
          />
          <StatCard
            title="PQC Assets"
            value="94"
            change="+21"
            icon={<FaDatabase />}
            type="success"
          />
          <StatCard
            title="ML-KEM Keys"
            value="57"
            change="+12"
            icon={<FaKey />}
            type="success"
          />
          <StatCard
            title="ML-DSA Keys"
            value="49"
            change="+8"
            icon={<FaShieldAlt />}
            type="success"
          />
          <StatCard
            title="Migration Progress"
            value="68%"
            change="+11%"
            icon={<FaChartBar />}
            type="success"
          />
          <StatCard
            title="Audit Logs"
            value="1,842"
            change="+203"
            icon={<FaFileAlt />}
            type="success"
          />
          <StatCard
            title="Risk Reports"
            value="17"
            change="+2 critical"
            icon={<FaExclamationTriangle />}
            type="danger"
          />
        </section>

       <div className="dashboard-content">

  <section className="carousel-section">
    <SecurityCarousel />
  </section>

  <section className="network-section">
    <NetworkTopology />
  </section>

  <section className="content-grid">

    <div className="left-column">
      <OverviewChart />
      <ActivityTable />
    </div>

    <div className="right-column">
      <RiskPanel />

      <SystemHealth/>
    </div>

  </section>

  <Footer />

</div>
      </main>
    </div>
  );
}

export default App;