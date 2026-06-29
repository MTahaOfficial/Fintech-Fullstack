import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaPlus,
  FaTrash,
  FaEdit,
  FaWallet,
  FaExclamationTriangle,
} from "react-icons/fa";
import "./BudgetPlanner.css";

function BudgetPlanner() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString("default", { month: "long" });
  const currentYear = currentDate.getFullYear();

  const [budgets, setBudgets] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    category: "Food",
    amount: "",
    month: currentMonth,
    year: currentYear,
  });

  const fetchBudgets = async () => {
    const res = await axios.get(`http://localhost:5000/api/budgets/${user._id}`);
    setBudgets(res.data.budgets || []);
  };

  useEffect(() => {
    if (user._id) fetchBudgets();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      category: "Food",
      amount: "",
      month: currentMonth,
      year: currentYear,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/budgets/${editingId}`, {
          ...formData,
          amount: Number(formData.amount),
          year: Number(formData.year),
        });

        setMessage("Budget updated successfully.");
      } else {
        await axios.post("http://localhost:5000/api/budgets", {
          userId: user._id,
          ...formData,
          amount: Number(formData.amount),
          year: Number(formData.year),
        });

        setMessage("Budget created successfully.");
      }

      resetForm();
      fetchBudgets();
    } catch (error) {
      setMessage(error.response?.data?.message || "Budget action failed.");
    }
  };

  const handleEdit = (budget) => {
    setEditingId(budget._id);
    setFormData({
      category: budget.category,
      amount: budget.amount,
      month: budget.month,
      year: budget.year,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this budget?");
    if (!confirmDelete) return;

    await axios.delete(`http://localhost:5000/api/budgets/${id}`);
    fetchBudgets();
  };

  const getProgress = (budget) => {
    if (!budget.amount) return 0;
    return Math.min((budget.spent / budget.amount) * 100, 100);
  };

  return (
    <Layout>
      <div className="budget-page">
        <div className="budget-header">
          <div>
            <h1>Budget Planner</h1>
            <p>Set monthly budgets and track your spending automatically.</p>
          </div>
        </div>

        <div className="budget-layout">
          <div className="budget-form-card">
            <h2>{editingId ? "Edit Budget" : "Create Budget"}</h2>

            {message && <div className="budget-message">{message}</div>}

            <form onSubmit={handleSubmit} className="budget-form">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Food</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Entertainment</option>
                <option>Wallet</option>
                <option>Transfer</option>
                <option>Bills</option>
                <option>Health</option>
                <option>Education</option>
                <option>Other</option>
              </select>

              <label>Budget Amount</label>
              <input
                type="number"
                name="amount"
                placeholder="Enter budget amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />

              <label>Month</label>
              <select name="month" value={formData.month} onChange={handleChange}>
                <option>January</option>
                <option>February</option>
                <option>March</option>
                <option>April</option>
                <option>May</option>
                <option>June</option>
                <option>July</option>
                <option>August</option>
                <option>September</option>
                <option>October</option>
                <option>November</option>
                <option>December</option>
              </select>

              <label>Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
              />

              <button>
                <FaPlus />
                {editingId ? "Update Budget" : "Create Budget"}
              </button>

              {editingId && (
                <button type="button" className="cancel-budget-btn" onClick={resetForm}>
                  Cancel Edit
                </button>
              )}
            </form>
          </div>

          <div className="budget-list-card">
            <h2>Your Budgets</h2>

            {budgets.length === 0 ? (
              <div className="budget-empty">
                <FaWallet />
                <h3>No budgets yet</h3>
                <p>Create your first monthly budget.</p>
              </div>
            ) : (
              <div className="budget-list">
                {budgets.map((budget) => {
                  const progress = getProgress(budget);
                  const exceeded = budget.spent > budget.amount;
                  const warning = progress >= 80 && !exceeded;

                  return (
                    <div className="budget-item" key={budget._id}>
                      <div className="budget-item-top">
                        <div>
                          <h3>{budget.category}</h3>
                          <p>
                            {budget.month} {budget.year}
                          </p>
                        </div>

                        <span className={exceeded ? "budget-status exceeded" : "budget-status active"}>
                          {exceeded ? "Exceeded" : "Active"}
                        </span>
                      </div>

                      <div className="budget-amount-row">
                        <p>
                          Spent: <strong>${Number(budget.spent || 0).toLocaleString()}</strong>
                        </p>
                        <p>
                          Limit: <strong>${Number(budget.amount || 0).toLocaleString()}</strong>
                        </p>
                      </div>

                      <div className="budget-progress">
                        <div
                          className={exceeded ? "exceeded-bar" : warning ? "warning-bar" : ""}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>

                      {warning && (
                        <div className="budget-warning">
                          <FaExclamationTriangle />
                          You have used more than 80% of this budget.
                        </div>
                      )}

                      {exceeded && (
                        <div className="budget-warning danger">
                          <FaExclamationTriangle />
                          You have exceeded this budget.
                        </div>
                      )}

                      <div className="budget-actions">
                        <button onClick={() => handleEdit(budget)}>
                          <FaEdit />
                          Edit
                        </button>

                        <button className="delete" onClick={() => handleDelete(budget._id)}>
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default BudgetPlanner;