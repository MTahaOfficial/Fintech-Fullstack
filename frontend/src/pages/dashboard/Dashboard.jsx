import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaPiggyBank,
  FaPlus,
  FaPaperPlane,
  FaDownload,
} from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [wallet, setWallet] = useState({ balance: 0 });
  const [transactions, setTransactions] = useState([]);

  const fetchDashboardData = async () => {
    try {
      const walletRes = await axios.get(
        `http://localhost:5000/api/wallet/${user._id}`
      );

      const transactionRes = await axios.get(
        `http://localhost:5000/api/transactions/${user._id}`
      );

      setWallet(walletRes.data.wallet);
      setTransactions(transactionRes.data.transactions);
    } catch (error) {
      console.log("Dashboard data error:", error);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchDashboardData();
    }
  }, []);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense" || item.type === "withdraw")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalSavings = wallet.balance - totalExpenses;

  return (
    <Layout>
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Good morning, {user.fullName || "User"} 👋</h1>
            <p>Here’s what’s happening with your finances today.</p>
          </div>

          <button className="date-btn">Live MongoDB Data</button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div>
              <p>Total Balance</p>
              <h2>${wallet.balance.toLocaleString()}</h2>
              <span className="positive">Wallet balance</span>
            </div>
            <div className="stat-icon purple">
              <FaWallet />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <p>Total Income</p>
              <h2>${totalIncome.toLocaleString()}</h2>
              <span className="positive">Money added</span>
            </div>
            <div className="stat-icon green">
              <FaArrowUp />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <p>Total Expenses</p>
              <h2>${totalExpenses.toLocaleString()}</h2>
              <span className="negative">Withdrawals / expenses</span>
            </div>
            <div className="stat-icon red">
              <FaArrowDown />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <p>Total Savings</p>
              <h2>${totalSavings.toLocaleString()}</h2>
              <span className="positive">Current savings</span>
            </div>
            <div className="stat-icon violet">
              <FaPiggyBank />
            </div>
          </div>
        </div>

        <div className="dashboard-main-grid">
          <div className="dashboard-card spending-card">
            <div className="card-header">
              <h3>Spending Overview</h3>
              <button>This Week</button>
            </div>

            <div className="chart-placeholder">
              <div className="chart-line"></div>
              <div className="chart-tooltip">
                ${totalExpenses.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="dashboard-card transactions-card">
            <div className="card-header">
              <h3>Recent Transactions</h3>
              <button>View all</button>
            </div>

            <div className="transaction-list">
              {transactions.length === 0 ? (
                <p className="empty-text">No transactions yet.</p>
              ) : (
                transactions.slice(0, 5).map((item) => (
                  <div className="transaction-item" key={item._id}>
                    <div
                      className={`transaction-logo ${
                        item.type === "income" ? "salary" : "netflix"
                      }`}
                    >
                      {item.type === "income" ? <FaArrowUp /> : <FaArrowDown />}
                    </div>

                    <div>
                      <h4>{item.description || item.category}</h4>
                      <p>{item.category}</p>
                    </div>

                    <div
                      className={`transaction-amount ${
                        item.type === "income"
                          ? "positive-text"
                          : "negative-text"
                      }`}
                    >
                      {item.type === "income" ? "+" : "-"}$
                      {Number(item.amount).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bottom-grid">
          <div className="dashboard-card budget-card">
            <h3>Monthly Budget</h3>
            <div className="budget-row">
              <h2>
                ${totalExpenses.toLocaleString()} <span>spent</span>
              </h2>
              <p>{totalExpenses > 0 ? "Active" : "0%"}</p>
            </div>
            <div className="progress-bar">
              <div></div>
            </div>
          </div>

          <div className="dashboard-card quick-actions">
  <h3>Quick Actions</h3>

  <div className="action-buttons">
    <Link to="/add-money" className="action-btn">
      <FaPlus className="action-icon add" />
      Add Money
    </Link>

    <Link to="/send-money" className="action-btn">
      <FaPaperPlane className="action-icon send" />
      Send Money
    </Link>

    <Link to="/withdraw-money" className="action-btn">
      <FaDownload className="action-icon withdraw" />
      Withdraw
    </Link>
  </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;