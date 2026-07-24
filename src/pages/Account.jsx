import { Link, useNavigate } from "react-router-dom";
import "./Account.css";

function Account() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/");
  };

  return (
    <main className="account-page">
      <div className="account-card">
        <h1>Account</h1>
        <p className="account-subtitle">
          Sign in to manage your orders and preferences.
        </p>

        <form className="account-form" onSubmit={handleSubmit}>
          <label className="account-field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </label>

          <label className="account-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </label>

          <button type="submit" className="account-submit">
            Sign In
          </button>
        </form>

        <Link to="/" className="account-back-link">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default Account;