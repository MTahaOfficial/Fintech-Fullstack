import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div className="brand">
          <div className="brand-icon">F</div>
          <h2>FinEdge</h2>
        </div>

        <h1>
          Manage Your Finances <span>Smarter</span>
        </h1>

        <p>
          All your finances in one place. Track, analyze and grow your wealth
          with ease.
        </p>

        <div className="wallet-box">
          <div className="card card-one">
            <small>Virtual Card</small>
            <strong>VISA **** 9012</strong>
          </div>

          <div className="card card-two">
            <small>Monthly Spending</small>
            <strong>$2,840.50</strong>
            <span>+12.5%</span>
          </div>

          <div className="card card-three">
            <small>Recent Transactions</small>
            <strong>+$2,500</strong>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <form className="auth-form" onSubmit={handleLogin}>
          <h1>Welcome Back</h1>
          <p className="subtitle">Login to your account to continue</p>

          <div className="tabs">
            <Link className="active" to="/login">
              Login
            </Link>
            <Link to="/register">Register</Link>
          </div>

          <button type="button" className="social-btn">
            G Continue with Google
          </button>

          <button type="button" className="social-btn">
             Continue with Apple
          </button>

          <div className="divider">
            <span></span>
            <p>or continue with</p>
            <span></span>
          </div>

          {error && <p className="error-message">{error}</p>}

          <label>Email address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <div className="form-row">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button type="submit" className="main-btn" disabled={loading}>
            {loading ? "Logging in..." : "Log In →"}
          </button>

          <p className="bottom-text">
            Don’t have an account? <Link to="/register">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;