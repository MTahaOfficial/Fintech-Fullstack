import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaFilePdf,
  FaDownload,
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaExchangeAlt,
} from "react-icons/fa";
import "./Statement.css";

function Statement() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    income: 0,
    expense: 0,
    transfer: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user._id) {
      fetchTransactions();
    }
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/transactions/${user._id}`
      );

      const list = response.data.transactions || [];

      setTransactions(list);

      let income = 0;
      let expense = 0;
      let transfer = 0;

      list.forEach((item) => {
        if (item.type === "income") {
          income += Number(item.amount);
        } else if (
          item.type === "expense" ||
          item.type === "withdraw"
        ) {
          expense += Number(item.amount);
        } else if (item.type === "transfer") {
          transfer += Number(item.amount);
        }
      });

      setSummary({
        income,
        expense,
        transfer,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadStatement = () => {
    window.open(
      `http://localhost:5000/api/statements/${user._id}`,
      "_blank"
    );
  };

  if (loading) {
    return (
      <Layout>
        <div className="statement-loading">
          Loading Statement...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="statement-page">
        <div className="statement-header">
          <div>
            <h1>Bank Statement</h1>
            <p>
              View your account summary and download your PDF statement.
            </p>
          </div>

          <button
            className="download-btn"
            onClick={downloadStatement}
          >
            <FaDownload />
            Download PDF
          </button>
        </div>

        <div className="statement-summary">
          <div className="summary-card">
            <FaArrowUp className="green" />

            <div>
              <p>Total Income</p>
              <h2>${summary.income.toLocaleString()}</h2>
            </div>
          </div>

          <div className="summary-card">
            <FaArrowDown className="red" />

            <div>
              <p>Total Expenses</p>
              <h2>${summary.expense.toLocaleString()}</h2>
            </div>
          </div>

          <div className="summary-card">
            <FaExchangeAlt className="purple" />

            <div>
              <p>Total Transfers</p>
              <h2>${summary.transfer.toLocaleString()}</h2>
            </div>
          </div>

          <div className="summary-card">
            <FaWallet className="blue" />

            <div>
              <p>Current Balance</p>
              <h2>
                $
                {(
                  summary.income -
                  summary.expense -
                  summary.transfer
                ).toLocaleString()}
              </h2>
            </div>
          </div>
        </div>

        <div className="statement-card">
          <div className="statement-title">
            <FaFilePdf />
            <h2>Recent Transactions</h2>
          </div>

          <table className="statement-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                transactions.map((item) => (
                  <tr key={item._id}>
                    <td>
                      {new Date(
                        item.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      {item.description ||
                        "No Description"}
                    </td>

                    <td>{item.category}</td>

                    <td className={item.type}>
                      {item.type}
                    </td>

                    <td>
                      ${Number(item.amount).toLocaleString()}
                    </td>

                    <td>{item.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

export default Statement;