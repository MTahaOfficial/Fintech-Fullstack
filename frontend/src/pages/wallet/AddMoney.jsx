import { useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import "./Wallet.css";

function AddMoney() {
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
      await axios.post("http://localhost:5000/api/wallet/add-money", {
        userId: user._id,
        amount: Number(formData.amount),
      });

      // Optional transaction record
      await axios.post("http://localhost:5000/api/wallet/add-money", {
         userId: user._id,
         amount: Number(formData.amount),
       });

      setMessageType("success");
      setMessage("Money added successfully!");

      setFormData({
        amount: "",
        category: "Wallet",
        description: "",
      });
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message ||
          "Unable to add money."
      );
    }

    setLoading(false);
  };

  return (
    <Layout>
      <div className="wallet-page">
        <div className="wallet-header">
          <div>
            <h1>Add Money</h1>
            <p>Deposit money into your wallet.</p>
          </div>
        </div>

        <div className="wallet-card">
          <h2>Wallet Deposit</h2>

          <p className="muted">
            Choose an amount or enter your own.
          </p>

          {message && (
            <div className={`wallet-message ${messageType}`}>
              {message}
            </div>
          )}

          <div className="quick-amounts">
            <button
              type="button"
              onClick={() => setQuickAmount(500)}
            >
              $500
            </button>

            <button
              type="button"
              onClick={() => setQuickAmount(1000)}
            >
              $1000
            </button>

            <button
              type="button"
              onClick={() => setQuickAmount(2500)}
            >
              $2500
            </button>

            <button
              type="button"
              onClick={() => setQuickAmount(5000)}
            >
              $5000
            </button>
          </div>

          <form
            className="wallet-form"
            onSubmit={handleSubmit}
          >
            <div>
              <label>Amount</label>

              <input
                type="number"
                name="amount"
                min="1"
                placeholder="Enter amount"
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
                <option>Salary</option>
                <option>Investment</option>
                <option>Bonus</option>
                <option>Freelancing</option>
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

            <button
              className="wallet-btn"
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : "Add Money"}
            </button>
          </form>

          <div className="wallet-info-box">
            <h3>Information</h3>

            <p>
              Deposited money will immediately
              update your wallet balance and
              create a new transaction record
              inside MongoDB.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AddMoney;