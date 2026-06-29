import { useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import { FaUniversity, FaPlus } from "react-icons/fa";
import "./LinkedAccounts.css";

function AddLinkedAccount() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    bankName: "Meezan Bank",
    accountTitle: user.fullName || "",
    accountNumber: "",
    iban: "",
    accountType: "Savings",
    currency: "PKR",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/linked-accounts", {
        userId: user._id,
        ...formData,
      });

      setMessage("Bank account linked successfully!");

      setFormData({
        bankName: "Meezan Bank",
        accountTitle: user.fullName || "",
        accountNumber: "",
        iban: "",
        accountType: "Savings",
        currency: "PKR",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to link bank account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="linked-page">
        <div className="linked-header">
          <div>
            <h1>Link Bank Account</h1>
            <p>Add your bank account for deposits and withdrawals.</p>
          </div>
        </div>

        <div className="add-linked-layout">
          <div className="linked-preview-card">
            <div className="linked-bank-icon large">
              <FaUniversity />
            </div>

            <h2>{formData.bankName}</h2>
            <p>{formData.accountType} Account</p>

            <div className="preview-bank-details">
              <div>
                <span>Account Title</span>
                <strong>{formData.accountTitle || "Account Holder"}</strong>
              </div>

              <div>
                <span>Account Number</span>
                <strong>
                  {formData.accountNumber
                    ? `**** **** ${formData.accountNumber.slice(-4)}`
                    : "**** **** 0000"}
                </strong>
              </div>

              <div>
                <span>Currency</span>
                <strong>{formData.currency}</strong>
              </div>
            </div>
          </div>

          <div className="add-linked-form-card">
            <h2>Account Details</h2>

            {message && <div className="linked-message">{message}</div>}

            <form onSubmit={handleSubmit} className="add-linked-form">
              <label>Bank Name</label>
              <select
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
              >
                <option>Meezan Bank</option>
                <option>HBL</option>
                <option>UBL</option>
                <option>Bank Alfalah</option>
                <option>MCB Bank</option>
                <option>Bank Al Habib</option>
                <option>Standard Chartered</option>
                <option>EasyPaisa</option>
                <option>JazzCash</option>
              </select>

              <label>Account Title</label>
              <input
                type="text"
                name="accountTitle"
                value={formData.accountTitle}
                onChange={handleChange}
                placeholder="Enter account title"
                required
              />

              <label>Account Number</label>
              <input
                type="text"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                placeholder="Enter account number"
                required
              />

              <label>IBAN</label>
              <input
                type="text"
                name="iban"
                value={formData.iban}
                onChange={handleChange}
                placeholder="PK36BANK0000000000000000"
              />

              <label>Account Type</label>
              <select
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
              >
                <option>Savings</option>
                <option>Current</option>
                <option>Business</option>
              </select>

              <label>Currency</label>
              <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
              >
                <option>PKR</option>
                <option>USD</option>
                <option>EUR</option>
                <option>AED</option>
              </select>

              <button disabled={loading}>
                <FaPlus />
                {loading ? "Linking..." : "Link Account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AddLinkedAccount;