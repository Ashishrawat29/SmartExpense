import { useState, useEffect, useCallback } from "react";
import { db, auth } from "../services/firebase";
import {
  collection, query, where, orderBy, getDocs,
} from "firebase/firestore";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import PredictionCard from "../components/PredictionCard";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, "expenses"),
        where("uid", "==", auth.currentUser.uid),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      setExpenses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const thisMonth = new Date().getMonth() + 1;
  const monthSpent = expenses
    .filter((e) => e.month === thisMonth)
    .reduce((s, e) => s + e.amount, 0);

  return (
    <div className="page">
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Total Spent</span>
          <span className="stat-value">₹{totalSpent.toLocaleString()}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">This Month</span>
          <span className="stat-value">₹{monthSpent.toLocaleString()}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Transactions</span>
          <span className="stat-value">{expenses.length}</span>
        </div>
      </div>

      <ExpenseForm onAdded={fetchExpenses} />

      {loading ? (
        <div className="card loading">Loading expenses…</div>
      ) : (
        <ExpenseList expenses={expenses} onDeleted={fetchExpenses} />
      )}

      <PredictionCard expenses={expenses} />
    </div>
  );
}
