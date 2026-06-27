import { useState, useEffect, useCallback } from "react";
import { db, auth } from "../services/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import Charts from "../components/Charts";

export default function Analytics() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, "expenses"),
        where("uid", "==", auth.currentUser.uid)
      );
      const snap = await getDocs(q);
      setExpenses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const topCategory = Object.entries(
    expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="page">
      <h1 className="page-title">Analytics</h1>

      {!loading && expenses.length > 0 && (
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Total Transactions</span>
            <span className="stat-value">{expenses.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Avg per Transaction</span>
            <span className="stat-value">
              ₹{(expenses.reduce((s, e) => s + e.amount, 0) / expenses.length).toFixed(0)}
            </span>
          </div>
          {topCategory && (
            <div className="stat-card">
              <span className="stat-label">Top Category</span>
              <span className="stat-value">{topCategory[0]}</span>
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="card loading">Loading data…</div>
      ) : (
        <Charts expenses={expenses} />
      )}
    </div>
  );
}
