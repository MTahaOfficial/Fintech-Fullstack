import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ProfileDropdown.css";

function ProfileDropdown() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="profile-dropdown">
      <button className="profile-btn" onClick={() => setOpen(!open)}>
        <div className="avatar">
          {user.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
        </div>

        <div>
          <h4>{user.fullName || "User"}</h4>
          <p>{user.email || "user@email.com"}</p>
        </div>

        <span>⌄</span>
      </button>

      {open && (
        <div className="dropdown-menu">
          <Link to="/profile">My Profile</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/notifications">Notifications</Link>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;