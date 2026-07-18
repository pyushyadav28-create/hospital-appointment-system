import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHeartbeat,
  FaEnvelope,
  FaLock,
  FaSignInAlt,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!formData.email || !formData.password) {
      setMessage("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", formData);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      const userRole = response.data.user.role;

      if (userRole === "admin") {
        navigate("/admin-dashboard");
      } else if (userRole === "doctor") {
        navigate("/doctor-dashboard");
      } else {
        navigate("/patient-dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-wrapper">
        <section className="auth-information">
          <Link className="auth-logo" to="/">
            <FaHeartbeat />
            <span>MediBook</span>
          </Link>

          <div>
            <span className="auth-badge">Secure patient login</span>

            <h1>Welcome back to MediBook.</h1>

            <p>
              Sign in to manage your appointments, view your profile and
              access your healthcare information.
            </p>

            <div className="auth-features">
              <div>
                <span>01</span>
                <p>View upcoming appointments</p>
              </div>

              <div>
                <span>02</span>
                <p>Book trusted medical specialists</p>
              </div>

              <div>
                <span>03</span>
                <p>Manage your healthcare online</p>
              </div>
            </div>
          </div>
        </section>

        <section className="auth-form-section">
          <div className="auth-card">
            <div className="auth-card-header">
              <h2>Log in</h2>
              <p>Enter your account details to continue.</p>
            </div>

            {message && (
              <div className="auth-message error-message">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>

                <div className="auth-input-group">
                  <FaEnvelope />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  Password
                </label>

                <div className="auth-input-group">
                  <FaLock />

                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary auth-submit-button"
                disabled={loading}
              >
                <FaSignInAlt className="me-2" />

                {loading ? "Logging in..." : "Log In"}
              </button>
            </form>

            <p className="auth-switch">
              Don&apos;t have an account?{" "}
              <Link to="/register">Create an account</Link>
            </p>

            <Link className="back-home-link" to="/">
              Return to homepage
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;