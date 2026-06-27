import { FaSearch, FaBell } from "react-icons/fa";

function Header() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2>Security Operations Dashboard</h2>
        <p>Post-Quantum Cryptography Migration Overview</p>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search assets, logs, risks..."
          />
        </div>

        <button type="button" className="icon-btn" aria-label="Notifications">
          <FaBell />
        </button>
      </div>
    </header>
  );
}

export default Header;