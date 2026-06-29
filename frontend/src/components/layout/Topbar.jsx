import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaBell, FaSearch } from "react-icons/fa";
import ProfileDropdown from "./ProfileDropdown";
import "./Topbar.css";

function Topbar() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    if (!user._id) return;

    try {
      const res = await fetch(`http://localhost:5000/api/notifications/${user._id}`);
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(fetchNotifications, 5000);

    window.addEventListener("focus", fetchNotifications);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", fetchNotifications);
    };
  }, []);

  const unreadCount = notifications.filter((item) => !item.isRead).length;
  const latestFive = notifications.slice(0, 5);

  const markAsRead = async (id, actionUrl) => {
    try {
      await fetch(`http://localhost:5000/api/notifications/read/${id}`, {
        method: "PUT",
      });

      fetchNotifications();

      if (actionUrl) {
        window.location.href = actionUrl;
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn">
          <FaBars />
        </button>

        <div className="topbar-search">
          <FaSearch />
          <input type="text" placeholder="Search transactions, cards, wallet..." />
        </div>
      </div>

      <div className="topbar-right">
        <div className="notification-wrapper">
          <button
            className="topbar-notification"
            onClick={() => setOpen(!open)}
          >
            <FaBell />

            {unreadCount > 0 && <span>{unreadCount}</span>}
          </button>

          {open && (
            <div className="notification-dropdown">
              <div className="notification-dropdown-header">
                <h3>Notifications</h3>
                <Link to="/notifications" onClick={() => setOpen(false)}>
                  View All
                </Link>
              </div>

              {latestFive.length === 0 ? (
                <div className="topbar-empty-notification">
                  No notifications yet
                </div>
              ) : (
                latestFive.map((item) => (
                  <button
                    key={item._id}
                    className={`topbar-notification-item ${
                      !item.isRead ? "unread" : ""
                    }`}
                    onClick={() => markAsRead(item._id, item.actionUrl)}
                  >
                    <div className="topbar-notification-dot"></div>

                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.message}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <ProfileDropdown />
      </div>
    </header>
  );
}

export default Topbar;