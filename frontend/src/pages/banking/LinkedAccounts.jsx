import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaUniversity,
  FaPlus,
  FaTrash,
  FaCheckCircle,
  FaStar,
  FaSyncAlt,
} from "react-icons/fa";
import "./LinkedAccounts.css";

function LinkedAccounts() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAccounts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/linked-accounts/${user._id}`
      );

      setAccounts(response.data.accounts || []);
    } catch (error) {
      console.log("Linked account error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchAccounts();
    }
  }, []);

  const setDefaultAccount = async (accountId) => {
    await axios.put(
      `http://localhost:5000/api/linked-accounts/default/${accountId}`
    );

    fetchAccounts();
  };

  const deleteAccount = async (accountId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this bank account?"
    );

    if (!confirmDelete) return;

    await axios.delete(
      `http://localhost:5000/api/linked-accounts/${accountId}`
    );

    fetchAccounts();
  };

  const maskAccountNumber = (number) => {
    if (!number) return "****";
    return `**** **** ${number.slice(-4)}`;
  };

  return (
    <Layout>
      <div className="linked-page">
        <div className="linked-header">
          <div>
            <h1>Linked Bank Accounts</h1>
            <p>Manage your connected bank accounts for deposits and withdrawals.</p>
          </div>

          <div className="linked-header-actions">
            <button onClick={fetchAccounts}>
              <FaSyncAlt />
              Refresh
            </button>

            <Link to="/add-linked-account">
              <FaPlus />
              Link Account
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="linked-loading">Loading accounts...</div>
        ) : accounts.length === 0 ? (
          <div className="linked-empty">
            <FaUniversity />
            <h2>No linked accounts</h2>
            <p>Link your first bank account to start managing transfers.</p>
            <Link to="/add-linked-account">Link Bank Account</Link>
          </div>
        ) : (
          <div className="linked-grid">
            {accounts.map((account) => (
              <div className="linked-card" key={account._id}>
                <div className="linked-bank-icon">
                  <FaUniversity />
                </div>

                <div className="linked-main">
                  <div className="linked-card-top">
                    <div>
                      <h2>{account.bankName}</h2>
                      <p>{account.accountType} Account</p>
                    </div>

                    {account.isDefault && (
                      <span className="default-badge">
                        <FaStar />
                        Default
                      </span>
                    )}
                  </div>

                  <div className="linked-info">
                    <div>
                      <span>Account Title</span>
                      <strong>{account.accountTitle}</strong>
                    </div>

                    <div>
                      <span>Account Number</span>
                      <strong>{maskAccountNumber(account.accountNumber)}</strong>
                    </div>

                    <div>
                      <span>IBAN</span>
                      <strong>{account.iban || "Not provided"}</strong>
                    </div>

                    <div>
                      <span>Currency</span>
                      <strong>{account.currency}</strong>
                    </div>
                  </div>

                  <div className="linked-footer">
                    <span
                      className={`linked-status ${
                        account.status === "Verified" ? "verified" : "pending"
                      }`}
                    >
                      <FaCheckCircle />
                      {account.status}
                    </span>

                    <div className="linked-actions">
                      {!account.isDefault && (
                        <button onClick={() => setDefaultAccount(account._id)}>
                          Set Default
                        </button>
                      )}

                      <button
                        className="remove"
                        onClick={() => deleteAccount(account._id)}
                      >
                        <FaTrash />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default LinkedAccounts;  