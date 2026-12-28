import { useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { demoLogin, loginUser } from "../api/auth";
import { useAuth } from "../auth/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { accessToken, login } = useAuth();

  const from = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search || ""}`
    : "/";

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  if (accessToken) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);

      /*
       * Backend returns:
       * {
       *   access: "...",
       *   refresh: "..."
       * }
       *
       * It doesn't return the username,
       * so we preserve it from the form.
       */
      login({
        ...data,
        user: {
          username: form.username,
        },
      });

      navigate(from, { replace: true });
    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to login. Please check your username and password."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setDemoLoading(true);

    try {
      const data = await demoLogin();

      login(data);

      navigate(from, { replace: true });
    } catch (err) {
      console.error("Demo login error:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to start the demo. Please try again."
      );
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-card">
        <h2>Welcome back</h2>

        <p className="auth-intro">
          Sign in to continue your FlashDeck study session.
        </p>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              type="text"
              name="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={loading || demoLoading}
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>

        <div className="demo-login">
          <div className="auth-divider">
            <span>or</span>
          </div>

          <button
            type="button"
            className="secondary-button demo-button"
            onClick={handleDemoLogin}
            disabled={loading || demoLoading}
          >
            {demoLoading
              ? "Logging in..."
              : "Login as Demo User"}
          </button>
        </div>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">
            Register
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Login;
