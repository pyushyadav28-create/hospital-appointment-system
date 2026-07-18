import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarCheck,
  FaHeartbeat,
  FaHospitalUser,
  FaSignOutAlt,
  FaUserInjured,
  FaUserMd,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/adminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
    pending: 0,
  });

  const [recentAppointments, setRecentAppointments] = useState([]);
  const [recentDoctors, setRecentDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setLoading(true);

        const [statsResponse, overviewResponse] = await Promise.all([
          api.get("/admin/dashboard-stats", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          api.get("/admin/dashboard-overview", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        setStats(statsResponse.data.stats);

        setRecentAppointments(
          overviewResponse.data.recentAppointments || []
        );

        setRecentDoctors(
          overviewResponse.data.recentDoctors || []
        );
      } catch (error) {
        console.error("Admin dashboard error:", error);

        setMessage(
          error.response?.data?.message ||
            "Unable to load dashboard information."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "approved":
        return "admin-status approved";

      case "completed":
        return "admin-status completed";

      case "cancelled":
        return "admin-status cancelled";

      default:
        return "admin-status pending";
    }
  };

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <div>
          <div className="admin-logo">
            <FaHeartbeat />
            <span>MediBook</span>
          </div>

          <div className="admin-profile">
            <FaHospitalUser />

            <div>
              <strong>
                {storedUser?.full_name || "Administrator"}
              </strong>

              <span>Administrator</span>
            </div>
          </div>

          <nav>
            <button className="active">
              Dashboard
            </button>

            <button
              onClick={() =>
                navigate("/admin/doctors/add")
              }
            >
              Add Doctor
            </button>

            <button
              onClick={() =>
                navigate("/admin/appointments")
              }
            >
              Appointments
            </button>
          </nav>
        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      <section className="admin-content">
        <header>
          <h1>Admin Dashboard</h1>

          <p>
            Welcome back,
            <strong>
              {" "}
              {storedUser?.full_name || "Administrator"}
            </strong>
          </p>
        </header>

        {message && (
          <div className="admin-dashboard-message">
            {message}
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <FaUserMd />
            <h2>{stats.doctors}</h2>
            <p>Total Doctors</p>
          </div>

          <div className="stat-card">
            <FaUserInjured />
            <h2>{stats.patients}</h2>
            <p>Total Patients</p>
          </div>

          <div className="stat-card">
            <FaCalendarCheck />
            <h2>{stats.appointments}</h2>
            <p>Appointments</p>
          </div>

          <div className="stat-card">
            <FaHeartbeat />
            <h2>{stats.pending}</h2>
            <p>Pending</p>
          </div>
        </div>

        <div className="quick-actions">
          <button
            onClick={() =>
              navigate("/admin/doctors/add")
            }
          >
            Add Doctor
          </button>

          <button
            onClick={() =>
              navigate("/admin/appointments")
            }
          >
            Manage Appointments
          </button>
        </div>

        <section className="admin-overview-grid">
          <div className="admin-overview-card">
            <div className="admin-overview-heading">
              <div>
                <h2>Recent Appointments</h2>
                <p>Latest bookings across the hospital.</p>
              </div>

              <button
                onClick={() =>
                  navigate("/admin/appointments")
                }
              >
                View all
              </button>
            </div>

            {loading ? (
              <p>Loading appointments...</p>
            ) : recentAppointments.length === 0 ? (
              <div className="admin-empty-state">
                No recent appointments found.
              </div>
            ) : (
              <div className="admin-recent-list">
                {recentAppointments.map((appointment) => (
                  <article
                    className="admin-recent-item"
                    key={appointment.id}
                  >
                    <div>
                      <h3>{appointment.patient_name}</h3>

                      <p>
                        With {appointment.doctor_name}
                      </p>
                    </div>

                    <div className="admin-recent-meta">
                      <strong>
                        {appointment.appointment_date}
                      </strong>

                      <span>
                        {appointment.appointment_time}
                      </span>
                    </div>

                    <span
                      className={getStatusClass(
                        appointment.status
                      )}
                    >
                      {appointment.status}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="admin-overview-card">
            <div className="admin-overview-heading">
              <div>
                <h2>Recent Doctors</h2>
                <p>Newest doctors added to MediBook.</p>
              </div>

              <button
                onClick={() =>
                  navigate("/admin/doctors/add")
                }
              >
                Add doctor
              </button>
            </div>

            {loading ? (
              <p>Loading doctors...</p>
            ) : recentDoctors.length === 0 ? (
              <div className="admin-empty-state">
                No doctors found.
              </div>
            ) : (
              <div className="admin-doctor-list">
                {recentDoctors.map((doctor) => (
                  <article
                    className="admin-doctor-item"
                    key={doctor.id}
                  >
                    <div className="admin-doctor-icon">
                      <FaUserMd />
                    </div>

                    <div>
                      <h3>{doctor.full_name}</h3>

                      <p>
                        {doctor.specialization ||
                          doctor.department}
                      </p>

                      <span>
                        {doctor.qualification || "Doctor"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </section>
    </main>
  );
}

export default AdminDashboard;