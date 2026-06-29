import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaArrowUp,
  FaArrowDown,
  FaExchangeAlt,
  FaSearch,
  FaFilter,
  FaWallet,
} from "react-icons/fa";
import "./Transactions.css";

function Transactions() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `http://localhost:5000/api/transactions/${user._id}`
      );

      setTransactions(response.data.transactions || []);
      setFilteredTransactions(response.data.transactions || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load transactions"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchTransactions();
    }
  }, []);

  useEffect(() => {
    let data = [...transactions];

    if (typeFilter !== "all") {
      data = data.filter((item) => item.type === typeFilter);
    }

    if (searchTerm.trim() !== "") {
      data = data.filter((item) => {
        const description = item.description?.toLowerCase() || "";
        const category = item.category?.toLowerCase() || "";
        const type = item.type?.toLowerCase() || "";
        const search = searchTerm.toLowerCase();

        return (
          description.includes(search) ||
          category.includes(search) ||
          type.includes(search)
        );
      });
    }

    setFilteredTransactions(data);
  }, [searchTerm, typeFilter, transactions]);

  const getTransactionIcon = (type) => {
    if (type === "income") return <FaArrowUp />;
    if (type === "withdraw") return <FaArrowDown />;
    if (type === "transfer") return <FaExchangeAlt />;
    return <FaWallet />;
  };

  const getAmountSymbol = (type) => {
    if (type === "income") return "+";
    return "-";
  };

  const getAmountClass = (type) => {
    if (type === "income") return "amount-income";
    return "amount-expense";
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
      <div className="transactions-page">
        <div className="transactions-header">
          <div>
            <h1>Transactions</h1>
            <p>View, search and filter your complete transaction history.</p>
          </div>

          <button className="refresh-btn" onClick={fetchTransactions}>
            Refresh
          </button>
        </div>

        <div className="transactions-controls">
          <div className="transaction-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by category, type or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="transaction-filter">
            <FaFilter />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Transactions</option>
              <option value="income">Income</option>
              <option value="withdraw">Withdraw</option>
              <option value="transfer">Transfer</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div className="transactions-card">
          {loading ? (
            <div className="state-box">Loading transactions...</div>
          ) : error ? (
            <div className="state-box error-state">{error}</div>
          ) : filteredTransactions.length === 0 ? (
            <div className="state-box">No transactions found.</div>
          ) : (
            <div className="transactions-list">
              {filteredTransactions.map((item) => (
                <div className="transaction-row" key={item._id}>
                  <div className={`transaction-icon ${item.type}`}>
                    {getTransactionIcon(item.type)}
                  </div>

                  <div className="transaction-info">
                    <h3>{item.description || item.category}</h3>
                    <p>
                      {item.category} • {formatDate(item.createdAt)}
                    </p>
                  </div>

                  <div className="transaction-type">
                    <span>{item.type}</span>
                  </div>

                  <div className={`transaction-money ${getAmountClass(item.type)}`}>
                    {getAmountSymbol(item.type)}$
                    {Number(item.amount).toLocaleString()}
                  </div>

                  <div className="transaction-status">
                    {item.status || "completed"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Transactions;