import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { demoLogin } from "../api/auth";
import { useAuth } from "../auth/AuthContext";

const FEATURES = [
  {
    title: "Spaced review in 5 boxes",
    text: "Cards you know well move up a box. Hard cards come back sooner.",
  },
  {
    title: "Clear progress stats",
    text: "See due cards, mastered cards, and your accuracy at a glance.",
  },
  {
    title: "Focused study sessions",
    text: "Study only the cards that are due. Mark each one as Got it or Missed.",
  },
];

function Landing() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDemoLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const data = await demoLogin();

      login(data);

      navigate("/", { replace: true });
    } catch (err) {
      console.error("Demo login error:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to start the demo. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="landing">
      <section className="landing-hero">
        <span className="landing-tag">
          Flashcards · Spaced Repetition
        </span>

        <h1>
          Study smarter with{" "}
          <span>FlashDeck</span>
        </h1>

        <p className="landing-lead">
          Build decks, review cards in spaced boxes,
          and track your progress as you learn.
        </p>

        <div className="landing-actions">
          <button
            type="button"
            className="primary-button"
            onClick={handleDemoLogin}
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login as Demo User"}
          </button>

          <Link to="/login" className="secondary-button">
            Login
          </Link>

          <Link to="/register" className="secondary-button">
            Register
          </Link>
        </div>

        {error && (
          <div className="auth-error landing-error">
            {error}
          </div>
        )}
      </section>

      <section className="landing-features">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="landing-feature"
          >
            <h2>{feature.title}</h2>

            <p>{feature.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Landing;
