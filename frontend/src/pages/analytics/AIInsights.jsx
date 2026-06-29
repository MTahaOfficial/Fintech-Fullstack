import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaRobot,
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaPiggyBank,
  FaChartPie,
  FaLightbulb,
  FaExclamationTriangle,
} from "react-icons/fa";
import "./AIInsights.css";

function AIInsights() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchInsights = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/ai/insights/${user._id}`
      );

      setData(response.data);
    } catch (error) {
      console.log("AI Insights Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchInsights();
    }
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="ai-loading">Generating AI insights...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="ai-page">
        <div className="ai-header">
          <div>
            <h1>AI Financial Assistant</h1>
            <p>Smart insights based on your wallet, budgets and transactions.</p>
          </div>

          <button onClick={fetchInsights}>Refresh Insights</button>
        </div>

        <div className="ai-hero-card">
          <div className="ai-hero-icon">
            <FaRobot />
          </div>

          <div>
            <h2>Hello {user.fullName || "User"} 👋</h2>
            <p>{data?.insights?.mainInsight}</p>
          </div>
        </div>

        <div className="ai-stats-grid">
          <div className="ai-stat-card">
            <div>
              <p>Wallet Balance</p>
              <h2>${Number(data?.summary?.walletBalance || 0).toLocaleString()}</h2>
            </div>
            <span className="ai-icon purple">
              <FaWallet />
            </span>
          </div>

          <div className="ai-stat-card">
            <div>
              <p>Total Income</p>
              <h2>${Number(data?.summary?.totalIncome || 0).toLocaleString()}</h2>
            </div>
            <span className="ai-icon green">
              <FaArrowUp />
            </span>
          </div>

          <div className="ai-stat-card">
            <div>
              <p>Total Expenses</p>
              <h2>${Number(data?.summary?.totalExpenses || 0).toLocaleString()}</h2>
            </div>
            <span className="ai-icon red">
              <FaArrowDown />
            </span>
          </div>

          <div className="ai-stat-card">
            <div>
              <p>Net Savings</p>
              <h2>${Number(data?.summary?.netSavings || 0).toLocaleString()}</h2>
            </div>
            <span className="ai-icon violet">
              <FaPiggyBank />
            </span>
          </div>
        </div>

        <div className="ai-grid">
          <div className="ai-card">
            <div className="ai-card-title">
              <FaLightbulb />
              <h3>Spending Advice</h3>
            </div>

            <p>{data?.insights?.spendingAdvice}</p>
          </div>

          <div className="ai-card">
            <div className="ai-card-title">
              <FaChartPie />
              <h3>Top Category</h3>
            </div>

            {data?.summary?.topCategory ? (
              <p>
                Your highest spending category is{" "}
                <strong>{data.summary.topCategory.category}</strong> with{" "}
                <strong>
                  ${Number(data.summary.topCategory.amount).toLocaleString()}
                </strong>
                .
              </p>
            ) : (
              <p>No spending category data available yet.</p>
            )}
          </div>

          <div className="ai-card large">
            <div className="ai-card-title">
              <FaExclamationTriangle />
              <h3>Budget Advice</h3>
            </div>

            <p>{data?.insights?.budgetAdvice}</p>

            <div className="budget-warning-list">
              {data?.budgetWarnings?.length === 0 ? (
                <div className="ai-empty">No budget warnings yet.</div>
              ) : (
                data?.budgetWarnings?.map((item, index) => (
                  <div className="ai-budget-row" key={index}>
                    <div>
                      <h4>{item.category}</h4>
                      <p>
                        Spent ${Number(item.spent).toLocaleString()} of $
                        {Number(item.amount).toLocaleString()}
                      </p>
                    </div>

                    <span className={item.status.toLowerCase()}>
                      {item.percentage}%
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="ai-card large">
            <div className="ai-card-title">
              <FaRobot />
              <h3>Recent Activity Summary</h3>
            </div>

            {data?.recentTransactions?.length === 0 ? (
              <div className="ai-empty">No recent transactions found.</div>
            ) : (
              <div className="ai-transaction-list">
                {data?.recentTransactions?.map((item) => (
                  <div className="ai-transaction-row" key={item._id}>
                    <div>
                      <h4>{item.description || item.category}</h4>
                      <p>{item.type}</p>
                    </div>

                    <strong>
                      {item.type === "income" ? "+" : "-"}$
                      {Number(item.amount).toLocaleString()}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AIInsights;