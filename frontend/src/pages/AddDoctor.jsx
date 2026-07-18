import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHeartbeat,
  FaUserMd,
  FaEnvelope,
  FaLock,
  FaGraduationCap,
  FaBriefcaseMedical,
  FaPoundSign,
  FaHospital,
  FaArrowLeft,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/admin.css";

function AddDoctor() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    department_id: "",
    qualification: "",
    specialization: "",
    experience_years: "",
    consultation_fee: "",
    biography: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const response = await api.get("/departments");
        setDepartments(response.data.departments);
      } catch (error) {
        console.error("Unable to load departments:", error);

        setMessage("Unable to load departments.");
        setMessageType("error");
      }
    };

    loadDepartments();
  }, []);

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
      !formData.department_id ||
      !formData.qualification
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

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const doctorData = {
        ...formData,
        department_id: Number(formData.department_id),
        experience_years: formData.experience_years
          ? Number(formData.experience_years)
          : 0,
        consultation_fee: formData.consultation_fee
          ? Number(formData.consultation_fee)
          : 0,
      };

      const response = await api.post("/admin/doctors", doctorData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage(response.data.message);
      setMessageType("success");

      setFormData({
        full_name: "",
        email: "",
        password: "",
        department_id: "",
        qualification: "",
        specialization: "",
        experience_years: "",
        consultation_fee: "",
        biography: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to add the doctor. Please try again."
      );

      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-form-page">
      <aside className="admin-form-sidebar">
        <Link className="admin-form-logo" to="/admin-dashboard">
          <FaHeartbeat />
          <span>MediBook</span>
        </Link>

        <div>
          <span className="admin-form-badge">Administrator tools</span>

          <h1>Add a new doctor</h1>

          <p>
            Create a secure doctor account and assign the doctor to a hospital
            department.
          </p>

          <div className="admin-form-feature">
            <FaUserMd />
            <span>Create doctor login credentials</span>
          </div>

          <div className="admin-form-feature">
            <FaHospital />
            <span>Assign department and specialisation</span>
          </div>

          <div className="admin-form-feature">
            <FaBriefcaseMedical />
            <span>Record experience and consultation fee</span>
          </div>
        </div>
      </aside>

      <section className="admin-form-content">
        <div className="admin-form-card">
          <div className="admin-form-header">
            <div>
              <Link className="admin-back-link" to="/admin-dashboard">
                <FaArrowLeft />
                Back to dashboard
              </Link>

              <h2>Doctor information</h2>
              <p>Fields marked with * are required.</p>
            </div>
          </div>

          {message && (
            <div
              className={
                messageType === "success"
                  ? "admin-message admin-success"
                  : "admin-message admin-error"
              }
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label" htmlFor="full_name">
                  Full name *
                </label>

                <div className="admin-input-group">
                  <FaUserMd />

                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Dr Sarah Williams"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="email">
                  Email address *
                </label>

                <div className="admin-input-group">
                  <FaEnvelope />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="doctor@medibook.com"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="password">
                  Temporary password *
                </label>

                <div className="admin-input-group">
                  <FaLock />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="department_id">
                  Department *
                </label>

                <select
                  id="department_id"
                  name="department_id"
                  value={formData.department_id}
                  onChange={handleChange}
                  className="admin-select"
                >
                  <option value="">Select department</option>

                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="qualification">
                  Qualification *
                </label>

                <div className="admin-input-group">
                  <FaGraduationCap />

                  <input
                    id="qualification"
                    name="qualification"
                    type="text"
                    value={formData.qualification}
                    onChange={handleChange}
                    placeholder="MBBS, MD"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="specialization">
                  Specialisation
                </label>

                <div className="admin-input-group">
                  <FaHospital />

                  <input
                    id="specialization"
                    name="specialization"
                    type="text"
                    value={formData.specialization}
                    onChange={handleChange}
                    placeholder="Interventional Cardiology"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="experience_years">
                  Experience in years
                </label>

                <div className="admin-input-group">
                  <FaBriefcaseMedical />

                  <input
                    id="experience_years"
                    name="experience_years"
                    type="number"
                    min="0"
                    max="70"
                    value={formData.experience_years}
                    onChange={handleChange}
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="consultation_fee">
                  Consultation fee
                </label>

                <div className="admin-input-group">
                  <FaPoundSign />

                  <input
                    id="consultation_fee"
                    name="consultation_fee"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.consultation_fee}
                    onChange={handleChange}
                    placeholder="80.00"
                  />
                </div>
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="biography">
                  Biography
                </label>

                <textarea
                  id="biography"
                  name="biography"
                  value={formData.biography}
                  onChange={handleChange}
                  className="admin-textarea"
                  rows="5"
                  placeholder="Write a short professional biography..."
                />
              </div>

              <div className="col-12">
                <button
                  className="btn btn-primary admin-submit-button"
                  type="submit"
                  disabled={loading}
                >
                  <FaUserMd className="me-2" />

                  {loading ? "Adding doctor..." : "Add Doctor"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default AddDoctor;