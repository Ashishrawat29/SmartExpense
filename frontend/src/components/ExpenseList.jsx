import { db, auth } from "../services/firebase";
import { doc, deleteDoc } from "firebase/firestore";

const CATEGORY_ICONS = {
  Food: "🍔", Transport: "🚗", Shopping: "🛍️", Bills: "📄",
  Health: "💊", Entertainment: "🎬", Education: "📚", Other: "💼",
};

export default function ExpenseList({ expenses, onDeleted }) {
  async function handleDelete(id) {
    if (!window.confirm("Delete this expense?")) return;
    await deleteDoc(doc(db, "expenses", id));
    onDeleted?.();
  }

  if (!expenses.length) {
    return (
      <div className="card empty-state">
        <p>No expenses yet. Add your first one above! 💡</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">Recent Expenses</h2>
      <ul className="expense-list">
        {expenses.map((exp) => (
          <li key={exp.id} className="expense-item">
            <span className="exp-icon">{CATEGORY_ICONS[exp.category] || "💼"}</span>
            <div className="exp-details">
              <span className="exp-category">{exp.category}</span>
              {exp.description && <span className="exp-desc">{exp.description}</span>}
            </div>
            <div className="exp-meta">
              <span className="exp-amount">₹{exp.amount.toLocaleString()}</span>
              <span className="exp-month">Month {exp.month}</span>
            </div>
            <button
              className="btn btn-danger-sm"
              onClick={() => handleDelete(exp.id)}
              aria-label="Delete expense"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
