import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import {
  FaUserCircle,
  FaEnvelope,
  FaShieldAlt,
  FaCalendarAlt,
  FaUserEdit,
  FaLock,
  FaCheckCircle,
  FaPhone,
  FaMapMarkerAlt,
  FaIdCard,
  FaBriefcase,
  FaGlobe,
} from "react-icons/fa";
import "./Profile.css";

function Profile() {
  const localUser = JSON.parse(localStorage.getItem("user")) || {};

  const [user, setUser] = useState(localUser);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    cnic: "",
    occupation: "",
    nationality: "",
  });

  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState("");

  const fetchProfile = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/users/profile/${localUser._id}`
      );

      setUser(response.data.user);

      setFormData({
        fullName: response.data.user.fullName || "",
        phone: response.data.user.phone || "",
        address: response.data.user.address || "",
        cnic: response.data.user.cnic || "",
        occupation: response.data.user.occupation || "",
        nationality: response.data.user.nationality || "",
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (localUser._id) fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://localhost:5000/api/users/profile/${localUser._id}`,
        formData
      );

      setUser(response.data.user);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setMessage("Profile updated successfully!");
      setEditMode(false);
    } catch (error) {
      setMessage("Failed to update profile.");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="profile-loading">Loading Profile...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-left">
            <div className="profile-avatar">
              <FaUserCircle />
            </div>

            <div>
              <h1>{user.fullName}</h1>
              <p>{user.email}</p>

              <div className="status-badge">
                <FaCheckCircle />
                {user.status}
              </div>
            </div>
          </div>

          <button
            className="edit-profile-btn"
            onClick={() => setEditMode(!editMode)}
          >
            <FaUserEdit />
            {editMode ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {message && <div className="profile-message">{message}</div>}

        {editMode ? (
          <form className="profile-card edit-profile-form" onSubmit={handleUpdateProfile}>
            <h2>Edit Profile</h2>

            <div className="profile-form-grid">
              <div>
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>CNIC</label>
                <input
                  type="text"
                  name="cnic"
                  value={formData.cnic}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Occupation</label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Nationality</label>
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="save-profile-btn" type="submit">
              Save Changes
            </button>
          </form>
        ) : (
          <div className="profile-grid">
            <div className="profile-card">
              <h2>Personal Information</h2>

              <div className="info-row">
                <span><FaUserCircle /> Full Name</span>
                <strong>{user.fullName || "Not provided"}</strong>
              </div>

              <div className="info-row">
                <span><FaEnvelope /> Email</span>
                <strong>{user.email}</strong>
              </div>

              <div className="info-row">
                <span><FaPhone /> Phone</span>
                <strong>{user.phone || "Not provided"}</strong>
              </div>

              <div className="info-row">
                <span><FaIdCard /> CNIC</span>
                <strong>{user.cnic || "Not provided"}</strong>
              </div>

              <div className="info-row">
                <span><FaBriefcase /> Occupation</span>
                <strong>{user.occupation || "Not provided"}</strong>
              </div>

              <div className="info-row">
                <span><FaGlobe /> Nationality</span>
                <strong>{user.nationality || "Not provided"}</strong>
              </div>

              <div className="info-row">
                <span><FaMapMarkerAlt /> Address</span>
                <strong>{user.address || "Not provided"}</strong>
              </div>

              <div className="info-row">
                <span><FaCalendarAlt /> Member Since</span>
                <strong>{new Date(user.createdAt).toLocaleDateString()}</strong>
              </div>
            </div>

            <div className="profile-card">
              <h2>Security</h2>

              <div className="security-item">
                <div>
                  <h4>Password</h4>
                  <p>Keep your password secure and update it regularly.</p>
                </div>

                <Link to="/change-password" className="security-btn">
                  <FaLock />
                  Change Password
                </Link>
              </div>

              <div className="security-item">
                <div>
                  <h4>Two-Factor Authentication</h4>
                  <p>Add another layer of protection to your account.</p>
                </div>

                <button className="security-btn">Enable</button>
              </div>

              <div className="security-item">
                <div>
                  <h4>Account Status</h4>
                  <p>Your account is currently verified and active.</p>
                </div>

                <button className="security-btn">
                  <FaShieldAlt />
                  {user.status}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Profile;