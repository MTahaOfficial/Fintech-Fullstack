import { useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import { FaCreditCard, FaPlus } from "react-icons/fa";
import "./Cards.css";

function AddCard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const generateCardNumber = () => {
    return "4532" + Math.floor(100000000000 + Math.random() * 900000000000);
  };

  const generateCVV = () => {
    return Math.floor(100 + Math.random() * 900).toString();
  };

  const generateExpiry = () => {
    return "08/30";
  };

  const [formData, setFormData] = useState({
    cardHolder: user.fullName || "",
    type: "Visa",
    balance: 0,
    spendingLimit: 100000,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddCard = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/cards", {
        userId: user._id,
        cardNumber: generateCardNumber(),
        cardHolder: formData.cardHolder,
        expiryDate: generateExpiry(),
        cvv: generateCVV(),
        type: formData.type,
        balance: Number(formData.balance),
        spendingLimit: Number(formData.spendingLimit),
      });

      setMessage("Card added successfully!");

      setFormData({
        cardHolder: user.fullName || "",
        type: "Visa",
        balance: 0,
        spendingLimit: 100000,
      });
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to add card.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="cards-page">
        <div className="cards-header">
          <div>
            <h1>Add New Card</h1>
            <p>Create a virtual card for payments and spending.</p>
          </div>
        </div>

        <div className="add-card-layout">
          <div className="add-card-preview">
            <div className="bank-card">
              <div className="bank-card-top">
                <span>{formData.type}</span>
                <FaCreditCard />
              </div>

              <h2>**** **** **** 4587</h2>

              <div className="bank-card-bottom">
                <div>
                  <p>Card Holder</p>
                  <h4>{formData.cardHolder || "Card Holder"}</h4>
                </div>

                <div>
                  <p>Valid Thru</p>
                  <h4>08/30</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="add-card-form-card">
            <h2>Card Details</h2>

            {message && <div className="card-message">{message}</div>}

            <form onSubmit={handleAddCard} className="add-card-form">
              <label>Card Holder Name</label>
              <input
                type="text"
                name="cardHolder"
                value={formData.cardHolder}
                onChange={handleChange}
                required
              />

              <label>Card Type</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option>Visa</option>
                <option>Mastercard</option>
                <option>Virtual</option>
              </select>

              <label>Initial Balance</label>
              <input
                type="number"
                name="balance"
                value={formData.balance}
                onChange={handleChange}
              />

              <label>Spending Limit</label>
              <input
                type="number"
                name="spendingLimit"
                value={formData.spendingLimit}
                onChange={handleChange}
              />

              <button disabled={loading}>
                <FaPlus />
                {loading ? "Creating..." : "Create Card"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AddCard;