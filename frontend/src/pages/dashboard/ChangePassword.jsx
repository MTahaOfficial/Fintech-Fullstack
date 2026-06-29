import { useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import { FaLock, FaKey, FaEye, FaEyeSlash } from "react-icons/fa";
import "./ChangePassword.css";

function ChangePassword() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (formData.newPassword !== formData.confirmPassword) {
      setMessageType("error");
      setMessage("New password and confirmation password do not match.");
      return;
    }

    if (formData.newPassword.length < 6) {
      setMessageType("error");
      setMessage("Password must be at least 6 characters long.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        `http://localhost:5000/api/users/change-password/${user._id}`,
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }
      );

      setMessageType("success");
      setMessage(response.data.message);

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message || "Unable to change password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="change-password-page">

        <div className="change-password-header">
          <h1>Change Password</h1>
          <p>
            Keep your account secure by updating your password regularly.
          </p>
        </div>

        <div className="change-password-card">

          <div className="password-icon">
            <FaLock />
          </div>

          <h2>Update Password</h2>

          {message && (
            <div className={`password-message ${messageType}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="password-form">

            <div className="password-field">
              <label>Current Password</label>

              <div className="password-input">

                <FaKey />

                <input
                  type={showCurrent ? "text" : "password"}
                  name="currentPassword"
                  placeholder="Enter current password"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                >
                  {showCurrent ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>
            </div>

            <div className="password-field">
              <label>New Password</label>

              <div className="password-input">

                <FaKey />

                <input
                  type={showNew ? "text" : "password"}
                  name="newPassword"
                  placeholder="Enter new password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                >
                  {showNew ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>
            </div>

            <div className="password-field">
              <label>Confirm Password</label>

              <div className="password-input">

                <FaKey />

                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm new password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>
            </div>

            <button
              className="update-password-btn"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

          </form>

        </div>
      </div>
    </Layout>
  );
}

export default ChangePassword;