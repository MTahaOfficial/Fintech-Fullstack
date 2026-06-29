import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Profile from "./pages/dashboard/Profile.jsx";
import ChangePassword from "./pages/dashboard/ChangePassword.jsx";
import Settings from "./pages/dashboard/Settings.jsx";

import Wallet from "./pages/wallet/Wallet.jsx";
import SendMoney from "./pages/wallet/SendMoney.jsx";
import AddMoney from "./pages/wallet/AddMoney.jsx";
import WithdrawMoney from "./pages/wallet/WithdrawMoney.jsx";

import Transactions from "./pages/transactions/Transactions.jsx";
import TransactionDetails from "./pages/transactions/TransactionDetails.jsx";

import LinkedAccounts from "./pages/banking/LinkedAccounts.jsx";
import Cards from "./pages/banking/Cards.jsx";
import AddCard from "./pages/banking/AddCard.jsx";
import CardDetails from "./pages/banking/CardDetails";
import AddLinkedAccount from "./pages/banking/AddLinkedAccount.jsx";


import SpendingAnalytics from "./pages/analytics/SpendingAnalytics.jsx";
import BudgetPlanner from "./pages/analytics/BudgetPlanner.jsx";
import AIInsights from "./pages/analytics/AIInsights.jsx";

import Notifications from "./pages/support/Notifications.jsx";
import HelpCenter from "./pages/support/HelpCenter.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/change-password"element={<ProtectedRoute><ChangePassword /></ProtectedRoute>}/>
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
      <Route path="/add-money" element={<ProtectedRoute><AddMoney /></ProtectedRoute>} />
      <Route path="/send-money" element={<ProtectedRoute><SendMoney /></ProtectedRoute>} />
      <Route path="/withdraw-money" element={<ProtectedRoute><WithdrawMoney /></ProtectedRoute>} />

      <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
      <Route path="/transactions/:id" element={<ProtectedRoute><TransactionDetails /></ProtectedRoute>} />

      <Route path="/linked-accounts" element={<ProtectedRoute><LinkedAccounts /></ProtectedRoute>} />
      <Route path="/cards" element={<ProtectedRoute><Cards /></ProtectedRoute>} />
      <Route path="/add-card" element={<ProtectedRoute><AddCard /></ProtectedRoute>} />
      <Route path="/add-linked-account" element={ <ProtectedRoute> <AddLinkedAccount /></ProtectedRoute> } />

      <Route path="/spending-analytics" element={<ProtectedRoute><SpendingAnalytics /></ProtectedRoute>} />
      <Route path="/analytics"element={<ProtectedRoute><SpendingAnalytics /></ProtectedRoute>}/>
      <Route path="/budget-planner" element={<ProtectedRoute><BudgetPlanner /></ProtectedRoute>} />
      <Route path="/ai-insights" element={<ProtectedRoute><AIInsights /></ProtectedRoute>} />

      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/help-center" element={<ProtectedRoute><HelpCenter /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;