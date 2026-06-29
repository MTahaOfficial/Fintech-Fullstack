import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaBell,
  FaWallet,
  FaExchangeAlt,
  FaUser,
  FaLock,
  FaTrash,
  FaCheck,
} from "react-icons/fa";
import "./Notifications.css";

function Notifications() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/notifications/${user._id}`
      );

      setNotifications(response.data.notifications || []);
    } catch (error) {
      console.log("Notification error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchNotifications();
    }
  }, []);

  const markAsRead = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/notifications/read/${id}`);
      fetchNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/notifications/read-all/${user._id}`
      );
      fetchNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotification = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notifications/${id}`);
      fetchNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  const getIcon = (type) => {
    if (type === "wallet") return <FaWallet />;
    if (type === "transaction") return <FaExchangeAlt />;
    if (type === "profile") return <FaUser />;
    if (type === "security") return <FaLock />;
    return <FaBell />;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  return (
    <Layout>
      <div className="notifications-page">
        <div className="notifications-header">
          <div>
            <h1>Notifications</h1>
            <p>You have {unreadCount} unread notifications.</p>
          </div>

          <button onClick={markAllAsRead} disabled={unreadCount === 0}>
            Mark all as read
          </button>
        </div>

        <div className="notifications-card">
          {loading ? (
            <div className="notification-empty">Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div className="notification-empty">
              <FaBell />
              <h3>No notifications yet</h3>
              <p>Your wallet, profile and security alerts will appear here.</p>
            </div>
          ) : (
            notifications.map((item) => (
              <div
                className={`notification-item ${
                  !item.isRead ? "unread" : ""
                }`}
                key={item._id}
              >
                <div className={`notification-icon ${item.type}`}>
                  {getIcon(item.type)}
                </div>

                <div className="notification-content">
                  <div className="notification-title-row">
                    <h3>{item.title}</h3>
                    {!item.isRead && <span>New</span>}
                  </div>

                  <p>{item.message}</p>
                  <small>{formatDate(item.createdAt)}</small>
                </div>

                <div className="notification-actions">
                  {!item.isRead && (
                    <button onClick={() => markAsRead(item._id)}>
                      <FaCheck />
                    </button>
                  )}

                  <button onClick={() => deleteNotification(item._id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Notifications;