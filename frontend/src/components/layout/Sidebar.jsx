import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaWallet,
  FaExchangeAlt,
  FaChartLine,
  FaCreditCard,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-circle">F</div>
        <h2>FinEdge</h2>
      </div>

      <ul className="sidebar-links">
        <li>
          <NavLink to="/dashboard">
            <FaHome />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/wallet">
            <FaWallet />
            <span>Wallet</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/transactions">
            <FaExchangeAlt />
            <span>Transactions</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/analytics">
            <FaChartLine />
            <span>Analytics</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/cards">
            <FaCreditCard />
            <span>Cards</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings">
            <FaCog />
            <span>Settings</span>
          </NavLink>
        </li>
      </ul>

      <button className="sidebar-logout" onClick={handleLogout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;