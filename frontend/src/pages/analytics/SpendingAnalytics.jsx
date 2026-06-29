import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  FaArrowUp,
  FaArrowDown,
  FaPiggyBank,
  FaChartPie,
} from "react-icons/fa";
import "./SpendingAnalytics.css";

function SpendingAnalytics() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#4f46e5", "#16a34a", "#f59e0b", "#dc2626", "#9333ea"];

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/transactions/${user._id}`
      );

      setTransactions(response.data.transactions || []);
    } catch (error) {
      console.log("Analytics error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchTransactions();
    }
  }, []);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = transactions
    .filter((item) => item.type === "withdraw" || item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const transfers = transactions
    .filter((item) => item.type === "transfer")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const savings = income - expenses - transfers;

  const categoryData = Object.values(
    transactions
      .filter((item) => item.type !== "income")
      .reduce((acc, item) => {
        const category = item.category || "General";

        if (!acc[category]) {
          acc[category] = {
            name: category,
            value: 0,
          };
        }

        acc[category].value += Number(item.amount);

        return acc;
      }, {})
  );

  const monthlyData = Object.values(
    transactions.reduce((acc, item) => {
      const date = new Date(item.createdAt);
      const month = date.toLocaleString("default", {
        month: "short",
      });

      if (!acc[month]) {
        acc[month] = {
          month,
          income: 0,
          expenses: 0,
        };
      }

      if (item.type === "income") {
        acc[month].income += Number(item.amount);
      } else {
        acc[month].expenses += Number(item.amount);
      }

      return acc;
    }, {})
  );

  const topCategory =
    categoryData.length > 0
      ? categoryData.reduce((max, item) =>
          item.value > max.value ? item : max
        )
      : null;

  if (loading) {
    return (
      <Layout>
        <div className="analytics-loading">
          Loading analytics...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="analytics-page">
        <div className="analytics-header">
          <div>
            <h1>Spending Analytics</h1>
            <p>
              Analyze your income, expenses, transfers and savings.
            </p>
          </div>
        </div>

        <div className="analytics-stats-grid">
          <div className="analytics-stat-card">
            <div>
              <p>Total Income</p>
              <h2>${income.toLocaleString()}</h2>
            </div>
            <span className="stat-icon green">
              <FaArrowUp />
            </span>
          </div>

          <div className="analytics-stat-card">
            <div>
              <p>Total Expenses</p>
              <h2>${expenses.toLocaleString()}</h2>
            </div>
            <span className="stat-icon red">
              <FaArrowDown />
            </span>
          </div>

          <div className="analytics-stat-card">
            <div>
              <p>Total Sent</p>
              <h2>${transfers.toLocaleString()}</h2>
            </div>
            <span className="stat-icon purple">
              <FaChartPie />
            </span>
          </div>

          <div className="analytics-stat-card">
            <div>
              <p>Net Savings</p>
              <h2>${savings.toLocaleString()}</h2>
            </div>
            <span className="stat-icon violet">
              <FaPiggyBank />
            </span>
          </div>
        </div>

        <div className="analytics-grid">
          <div className="analytics-card large">
            <div className="analytics-card-header">
              <h3>Income vs Expenses</h3>
              <span>Monthly overview</span>
            </div>

            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" fill="#16a34a" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expenses" fill="#dc2626" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <h3>Category Breakdown</h3>
              <span>Expense categories</span>
            </div>

            {categoryData.length === 0 ? (
              <div className="analytics-empty">No expense data yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    label
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="analytics-card large">
            <div className="analytics-card-header">
              <h3>Cash Flow Trend</h3>
              <span>Income and spending movement</span>
            </div>

            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#16a34a"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#dc2626"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="analytics-card insight-card">
            <h3>Smart Insight</h3>

            {topCategory ? (
              <>
                <h2>{topCategory.name}</h2>
                <p>
                  Your highest spending category is{" "}
                  <strong>{topCategory.name}</strong> with a total of{" "}
                  <strong>${topCategory.value.toLocaleString()}</strong>.
                </p>
              </>
            ) : (
              <p>
                Add more wallet activity to generate spending insights.
              </p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default SpendingAnalytics;