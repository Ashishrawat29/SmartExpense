import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";

export default function Navbar({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`nav-link${location.pathname === to ? " active" : ""}`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">💰</span>
        <span className="brand-name">SmartExpense</span>
      </div>
      {user && (
        <div className="navbar-links">
          {navLink("/", "Dashboard")}
          {navLink("/analytics", "Analytics")}
        </div>
      )}
      {user && (
        <div className="navbar-user">
          <span className="user-email">{user.email}</span>
          <button className="btn btn-ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
