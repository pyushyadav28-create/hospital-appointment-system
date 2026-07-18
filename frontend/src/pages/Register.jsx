import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHeartbeat,
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/auth.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    gender: "",
    date_of_birth: null,
    address: "",
    emergency_contact: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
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
    setMessageType("");

    if (
      !formData.full_name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setMessage("Please complete all required fields.");
      setMessageType("error");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const registrationData = {
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone || null,
        gender: formData.gender || null,
        date_of_birth: formData.date_of_birth
  ? formData.date_of_birth.toISOString().split("T")[0]
  : null,
        address: formData.address || null,
        emergency_contact: formData.emergency_contact || null,
      };

      const response = await api.post("/auth/register", registrationData);

      setMessage(response.data.message);
      setMessageType("success");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
      setMessageType("error");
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
            <span className="auth-badge">Patient registration</span>

            <h1>Manage your healthcare from one secure place.</h1>

            <p>
              Create your MediBook account to find doctors, book appointments
              and manage your healthcare online.
            </p>

            <div className="auth-features">
              <div>
                <span>01</span>
                <p>Search doctors by department</p>
              </div>

              <div>
                <span>02</span>
                <p>Book appointments online</p>
              </div>

              <div>
                <span>03</span>
                <p>Manage your appointment history</p>
              </div>
            </div>
          </div>
        </section>

        <section className="auth-form-section">
          <div className="auth-card register-card">
            <div className="auth-card-header">
              <h2>Create your account</h2>
              <p>Enter your information to register as a patient.</p>
            </div>

            {message && (
              <div
                className={
                  messageType === "success"
                    ? "auth-message success-message"
                    : "auth-message error-message"
                }
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <label htmlFor="full_name" className="form-label">
                    Full name *
                  </label>

                  <div className="auth-input-group">
                    <FaUser />

                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">
                    Email address *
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

                <div className="col-md-6">
                  <label htmlFor="phone" className="form-label">
                    Phone number
                  </label>

                  <div className="auth-input-group">
                    <FaPhone />

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="07123 456789"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="password" className="form-label">
                    Password *
                  </label>

                  <div className="auth-input-group">
                    <FaLock />

                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Minimum 8 characters"
                      autoComplete="new-password"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm password *
                  </label>

                  <div className="auth-input-group">
                    <FaLock />

                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="gender" className="form-label">
                    Gender
                  </label>

                  <select
                    id="gender"
                    name="gender"
                    className="auth-select"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="col-md-6">
  <label className="form-label">
    Date of Birth
  </label>

  <DatePicker
    selected={formData.date_of_birth}
    onChange={(date) =>
      setFormData({
        ...formData,
        date_of_birth: date,
      })
    }
    dateFormat="dd/MM/yyyy"
    showYearDropdown
    scrollableYearDropdown
    yearDropdownItemNumber={100}
    maxDate={new Date()}
    placeholderText="Select or type your date of birth"
    className="auth-datepicker"
    isClearable
  />
</div>

                <div className="col-12">
                  <label htmlFor="address" className="form-label">
                    Address
                  </label>

                  <div className="auth-input-group">
                    <FaMapMarkerAlt />

                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your address"
                      autoComplete="street-address"
                    />
                  </div>
                </div>

                <div className="col-12">
                  <label htmlFor="emergency_contact" className="form-label">
                    Emergency contact
                  </label>

                  <div className="auth-input-group">
                    <FaPhone />

                    <input
                      type="tel"
                      id="emergency_contact"
                      name="emergency_contact"
                      value={formData.emergency_contact}
                      onChange={handleChange}
                      placeholder="Emergency contact number"
                    />
                  </div>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-primary auth-submit-button"
                    disabled={loading}
                  >
                    {loading ? "Creating account..." : "Create Account"}
                  </button>
                </div>
              </div>
            </form>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Log in</Link>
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

export default Register;