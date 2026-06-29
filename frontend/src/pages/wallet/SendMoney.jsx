import { useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import "./Wallet.css";

function SendMoney() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    receiverEmail: "",
    amount: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/wallet/send-money", {
        senderId: user._id,
        receiverEmail: formData.receiverEmail,
        amount: Number(formData.amount),
        description: formData.description || "Money transfer",
      });

      setMessageType("success");
      setMessage("Money sent successfully!");

      setFormData({
        receiverEmail: "",
        amount: "",
        description: "",
      });
    } catch (error) {
      setMessageType("error");
      setMessage(error.response?.data?.message || "Unable to send money.");
    }

    setLoading(false);
  };

  return (
    <Layout>
      <div className="wallet-page">
        <div className="wallet-header">
          <div>
            <h1>Send Money</h1>
            <p>Transfer money to another registered user.</p>
          </div>
        </div>

        <div className="wallet-card">
          <h2>Money Transfer</h2>
          <p className="muted">
            Enter receiver email and amount to send money.
          </p>

          {message && (
            <div className={`wallet-message ${messageType}`}>
              {message}
            </div>
          )}

          <form className="wallet-form" onSubmit={handleSubmit}>
            <div>
              <label>Receiver Email</label>
              <input
                type="email"
                name="receiverEmail"
                placeholder="receiver@email.com"
                value={formData.receiverEmail}
                onChange={handleChange}
                required
              />
            </div>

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
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Optional message..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <button className="wallet-btn" disabled={loading}>
              {loading ? "Processing..." : "Send Money"}
            </button>
          </form>

          <div className="wallet-info-box">
            <h3>Information</h3>
            <p>
              Receiver must already be registered. The backend will deduct money
              from your wallet and add it to the receiver’s wallet.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default SendMoney;