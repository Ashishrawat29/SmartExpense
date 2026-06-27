import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
} from "chart.js";
import { Pie, Line, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale,
  PointElement, LineElement,
  BarElement, Title
);

const COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ef4444",
  "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6",
];

export default function Charts({ expenses }) {
  if (!expenses.length) {
    return (
      <div className="card empty-state">
        <p>Add expenses to see charts 📊</p>
      </div>
    );
  }

  // --- category breakdown for Pie ---
  const catTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const pieData = {
    labels: Object.keys(catTotals),
    datasets: [{
      data: Object.values(catTotals),
      backgroundColor: COLORS,
      borderWidth: 2,
      borderColor: "#1e1e2e",
    }],
  };

  // --- monthly totals for Line ---
  const monthTotals = expenses.reduce((acc, e) => {
    acc[e.month] = (acc[e.month] || 0) + e.amount;
    return acc;
  }, {});
  const sortedMonths = Object.keys(monthTotals).sort((a, b) => a - b);
  const monthNames = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const lineData = {
    labels: sortedMonths.map((m) => monthNames[m] || `Month ${m}`),
    datasets: [{
      label: "Monthly Spending (₹)",
      data: sortedMonths.map((m) => monthTotals[m]),
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.15)",
      fill: true,
      tension: 0.4,
      pointRadius: 5,
    }],
  };

  // --- category per month for Bar ---
  const categories = [...new Set(expenses.map((e) => e.category))];
  const barDatasets = categories.map((cat, i) => ({
    label: cat,
    data: sortedMonths.map((m) =>
      expenses.filter((e) => e.month === parseInt(m) && e.category === cat)
               .reduce((s, e) => s + e.amount, 0)
    ),
    backgroundColor: COLORS[i % COLORS.length],
  }));

  const barData = {
    labels: sortedMonths.map((m) => monthNames[m] || `Month ${m}`),
    datasets: barDatasets,
  };

  const chartOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#cdd6f4" } } },
    scales: {
      x: { ticks: { color: "#cdd6f4" }, grid: { color: "#313244" } },
      y: { ticks: { color: "#cdd6f4" }, grid: { color: "#313244" } },
    },
  };

  const pieOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#cdd6f4" }, position: "right" } },
  };

  return (
    <div className="charts-grid">
      <div className="card chart-card">
        <h3 className="chart-title">Spending by Category</h3>
        <div className="chart-wrap"><Pie data={pieData} options={pieOpts} /></div>
      </div>
      <div className="card chart-card">
        <h3 className="chart-title">Monthly Trend</h3>
        <div className="chart-wrap"><Line data={lineData} options={chartOpts} /></div>
      </div>
      <div className="card chart-card chart-card--wide">
        <h3 className="chart-title">Category Breakdown by Month</h3>
        <div className="chart-wrap"><Bar data={barData} options={{ ...chartOpts, plugins: { ...chartOpts.plugins, legend: { labels: { color: "#cdd6f4" } } } }} /></div>
      </div>
    </div>
  );
}
