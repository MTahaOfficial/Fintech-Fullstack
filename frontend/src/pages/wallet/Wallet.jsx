import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaPaperPlane,
  FaPlus,
  FaDownload,
  FaExchangeAlt,
} from "react-icons/fa";
import "./Wallet.css";

function Wallet() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [wallet, setWallet] = useState({ balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWalletData = async () => {
    try {
      setLoading(true);

      const walletRes = await axios.get(
        `http://localhost:5000/api/wallet/${user._id}`
      );

      const transactionRes = await axios.get(
        `http://localhost:5000/api/transactions/${user._id}`
      );

      setWallet(walletRes.data.wallet);
      setTransactions(transactionRes.data.transactions || []);
    } catch (error) {
      console.log("Wallet data error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchWalletData();
    }
  }, []);

  const totalAdded = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalWithdrawn = transactions
    .filter((item) => item.type === "withdraw")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalSent = transactions
    .filter((item) => item.type === "transfer")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const getTransactionIcon = (type) => {
    if (type === "income") return <FaArrowUp />;
    if (type === "withdraw") return <FaArrowDown />;
    if (type === "transfer") return <FaExchangeAlt />;
    return <FaWallet />;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <Layout>
      <div className="wallet-dashboard-page">
        <div className="wallet-dashboard-header">
          <div>
            <h1>Wallet</h1>
            <p>Manage your balance, transfers and wallet activity.</p>
          </div>

          <button onClick={fetchWalletData} className="wallet-refresh-btn">
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="wallet-loading">Loading wallet...</div>
        ) : (
          <>
            <div className="wallet-hero-card">
              <div>
                <p>Available Balance</p>
                <h2>${Number(wallet.balance || 0).toLocaleString()}</h2>
                <span>Linked to {user.email}</span>
              </div>

              <div className="wallet-hero-icon">
                <FaWallet />
              </div>
            </div>

            <div className="wallet-stats-grid">
              <div className="wallet-stat-card">
                <div className="wallet-stat-icon income">
                  <FaArrowUp />
                </div>
                <div>
                  <p>Total Added</p>
                  <h3>${totalAdded.toLocaleString()}</h3>
                </div>
              </div>

              <div className="wallet-stat-card">
                <div className="wallet-stat-icon withdraw">
                  <FaArrowDown />
                </div>
                <div>
                  <p>Total Withdrawn</p>
                  <h3>${totalWithdrawn.toLocaleString()}</h3>
                </div>
              </div>

              <div className="wallet-stat-card">
                <div className="wallet-stat-icon transfer">
                  <FaPaperPlane />
                </div>
                <div>
                  <p>Total Sent</p>
                  <h3>${totalSent.toLocaleString()}</h3>
                </div>
              </div>
            </div>

            <div className="wallet-action-section">
              <Link to="/add-money" className="wallet-action-btn">
                <FaPlus />
                Add Money
              </Link>

              <Link to="/send-money" className="wallet-action-btn">
                <FaPaperPlane />
                Send Money
              </Link>

              <Link to="/withdraw-money" className="wallet-action-btn">
                <FaDownload />
                Withdraw
              </Link>
            </div>

            <div className="wallet-activity-card">
              <div className="wallet-card-title">
                <h2>Recent Wallet Activity</h2>
                <Link to="/transactions">View All</Link>
              </div>

              {transactions.length === 0 ? (
                <div className="wallet-empty">No wallet activity yet.</div>
              ) : (
                <div className="wallet-activity-list">
                  {transactions.slice(0, 6).map((item) => (
                    <div className="wallet-activity-item" key={item._id}>
                      <div className={`wallet-activity-icon ${item.type}`}>
                        {getTransactionIcon(item.type)}
                      </div>

                      <div className="wallet-activity-info">
                        <h4>{item.description || item.category}</h4>
                        <p>
                          {item.category} • {formatDate(item.createdAt)}
                        </p>
                      </div>

                      <div
                        className={`wallet-activity-amount ${
                          item.type === "income" ? "green" : "red"
                        }`}
                      >
                        {item.type === "income" ? "+" : "-"}$
                        {Number(item.amount).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default Wallet;