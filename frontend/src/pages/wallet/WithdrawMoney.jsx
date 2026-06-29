import { useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import "./Wallet.css";

function WithdrawMoney() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    amount: "",
    category: "Wallet",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const setQuickAmount = (amount) => {
    setFormData({
      ...formData,
      amount,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/wallet/withdraw", {
        userId: user._id,
        amount: Number(formData.amount),
      });

      setMessageType("success");
      setMessage("Money withdrawn successfully!");

      setFormData({
        amount: "",
        category: "Wallet",
        description: "",
      });
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message || "Unable to withdraw money."
      );
    }

    setLoading(false);
  };

  return (
    <Layout>
      <div className="wallet-page">
        <div className="wallet-header">
          <div>
            <h1>Withdraw Money</h1>
            <p>Withdraw money from your wallet balance.</p>
          </div>
        </div>

        <div className="wallet-card">
          <h2>Wallet Withdrawal</h2>
          <p className="muted">Choose an amount or enter your own.</p>

          {message && (
            <div className={`wallet-message ${messageType}`}>
              {message}
            </div>
          )}

          <div className="quick-amounts">
            <button type="button" onClick={() => setQuickAmount(500)}>
              $500
            </button>

            <button type="button" onClick={() => setQuickAmount(1000)}>
              $1000
            </button>

            <button type="button" onClick={() => setQuickAmount(2500)}>
              $2500
            </button>

            <button type="button" onClick={() => setQuickAmount(5000)}>
              $5000
            </button>
          </div>

          <form className="wallet-form" onSubmit={handleSubmit}>
            <div>
              <label>Amount</label>
              <input
                type="number"
                name="amount"
                min="1"
                placeholder="Enter withdrawal amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Wallet</option>
                <option>Bank Transfer</option>
                <option>ATM Withdrawal</option>
                <option>Cash Out</option>
                <option>Personal Use</option>
              </select>
            </div>

            <div>
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Optional description..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <button className="wallet-btn" disabled={loading}>
              {loading ? "Processing..." : "Withdraw Money"}
            </button>
          </form>

          <div className="wallet-info-box">
            <h3>Information</h3>
            <p>
              Withdrawal will reduce your wallet balance. If your balance is
              insufficient, the backend will return an error and the withdrawal
              will not be processed.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default WithdrawMoney;