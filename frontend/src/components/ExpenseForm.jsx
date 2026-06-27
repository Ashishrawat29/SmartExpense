import { useState } from "react";
import { db, auth } from "../services/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Education", "Other"];

export default function ExpenseForm({ onAdded }) {
  const [form, setForm] = useState({ amount: "", category: "Food", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) {
      setError("Enter a valid amount.");
      return;
    }
    setLoading(true);
    try {
      const now = new Date();
      await addDoc(collection(db, "expenses"), {
        uid: auth.currentUser.uid,
        amount,
        category: form.category,
        description: form.description.trim(),
        month: now.getMonth() + 1,
        year: now.getFullYear(),
        createdAt: Timestamp.now(),
      });
      setForm({ amount: "", category: "Food", description: "" });
      onAdded?.();
    } catch (err) {
      setError("Failed to save expense. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2 className="card-title">Add Expense</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              placeholder="500"
              value={form.amount}
              onChange={handleChange}
              min="1"
              step="0.01"
              required
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Description (optional)</label>
          <input
            type="text"
            name="description"
            placeholder="e.g. Lunch at restaurant"
            value={form.description}
            onChange={handleChange}
            maxLength={100}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving…" : "+ Add Expense"}
        </button>
      </form>
    </div>
  );
}
