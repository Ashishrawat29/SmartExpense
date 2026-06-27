import { useState } from "react";
import { getPrediction, getAnomalies } from "../services/api";

export default function PredictionCard({ expenses }) {
  const [result, setResult] = useState(null);
  const [anomalies, setAnomalies] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePredict() {
    if (!expenses.length) {
      setError("Add some expenses first.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const payload = expenses.map((e) => ({
        month: e.month,
        amount: e.amount,
        category: e.category,
      }));
      const [pred, anom] = await Promise.all([
        getPrediction(payload),
        getAnomalies(payload),
      ]);
      setResult(pred);
      setAnomalies(anom);
    } catch {
      setError("Could not reach the prediction server. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  const trendIcon = { increasing: "📈", decreasing: "📉", stable: "➡️" };

  return (
    <div className="card prediction-card">
      <div className="prediction-header">
        <h2 className="card-title">🤖 AI Spending Prediction</h2>
        <button className="btn btn-primary" onClick={handlePredict} disabled={loading}>
          {loading ? "Analyzing…" : "Predict Next Month"}
        </button>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {result && (
        <div className="prediction-results">
          <div className="pred-stats">
            <div className="stat-box stat-box--highlight">
              <span className="stat-label">Predicted Spend</span>
              <span className="stat-value">₹{result.predicted_amount.toLocaleString()}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Your Average</span>
              <span className="stat-value">₹{result.average_spending.toLocaleString()}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Trend</span>
              <span className="stat-value">{trendIcon[result.trend]} {result.trend}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Confidence</span>
              <span className="stat-value">{result.confidence}</span>
            </div>
          </div>

          <div className="recommendation">
            <p>{result.recommendation}</p>
          </div>

          {Object.keys(result.category_breakdown).length > 0 && (
            <div className="breakdown-list">
              <h4>Category Totals</h4>
              {Object.entries(result.category_breakdown)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amt]) => (
                  <div key={cat} className="breakdown-item">
                    <span>{cat}</span>
                    <span>₹{amt.toLocaleString()}</span>
                  </div>
                ))}
            </div>
          )}

          {anomalies && (
            <div className={`anomaly-box ${anomalies.anomalies.length ? "anomaly-box--warn" : "anomaly-box--ok"}`}>
              <strong>Anomaly Detection:</strong> {anomalies.message}
              {anomalies.anomalies.length > 0 && (
                <ul>
                  {anomalies.anomalies.map((a) => (
                    <li key={a.month}>Month {a.month}: ₹{a.amount.toLocaleString()} (z={a.z_score})</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
