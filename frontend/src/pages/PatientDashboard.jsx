import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarCheck,
  FaUserMd,
  FaHistory,
  FaUserCircle,
  FaSignOutAlt,
  FaHeartbeat,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import "../styles/dashboard.css";
import api from "../services/api";

function PatientDashboard() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0,
  });

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const loadAppointments = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await api.get("/appointments/patient", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(response.data.stats);
        setAppointments(response.data.appointments);
      } catch (error) {
        console.error("Dashboard appointment error:", error);
      }
    };

    loadAppointments();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      appointment.status === "pending" ||
      appointment.status === "approved"
  );

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <FaHeartbeat />
          <span>MediBook</span>
        </div>

        <nav className="dashboard-nav">
          <button className="active">
            <FaCalendarCheck />
            Dashboard
          </button>

          <button onClick={() => navigate("/doctors")}>
            <FaUserMd />
            Find Doctors
          </button>

          <button onClick={() => navigate("/appointment-history")}>
            <FaCalendarCheck />
            Appointments
          </button>

          <button onClick={() => navigate("/appointment-history")}>
            <FaHistory />
            Appointment History
          </button>

          <button onClick={() => navigate("/patient-profile")}>
            <FaUserCircle />
            Profile
          </button>
        </nav>

        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Log Out
        </button>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p>Patient Dashboard</p>

            <h1>
              Welcome back, {storedUser?.full_name || "Patient"}
            </h1>
          </div>

          <div className="dashboard-user">
            <FaUserCircle />

            <div>
              <strong>
                {storedUser?.full_name || "Patient"}
              </strong>

              <span>{storedUser?.email || ""}</span>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome-card">
          <div>
            <span>Your health, simplified</span>

            <h2>Manage all your appointments in one place.</h2>

            <p>
              Find doctors, book appointments and manage your
              healthcare securely through MediBook.
            </p>

            <button
              className="btn btn-light"
              onClick={() => navigate("/doctors")}
            >
              <FaCalendarCheck className="me-2" />
              Book Appointment
            </button>
          </div>

          <FaUserMd className="welcome-doctor-icon" />
        </section>

        <section className="dashboard-stats">
          <div className="dashboard-stat-card">
            <div className="stat-icon blue">
              <FaCalendarCheck />
            </div>

            <div>
              <span>Total Appointments</span>
              <strong>{stats.total}</strong>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon orange">
              <FaClock />
            </div>

            <div>
              <span>Upcoming</span>
              <strong>{stats.upcoming}</strong>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon green">
              <FaCheckCircle />
            </div>

            <div>
              <span>Completed</span>
              <strong>{stats.completed}</strong>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon red">
              <FaTimesCircle />
            </div>

            <div>
              <span>Cancelled</span>
              <strong>{stats.cancelled}</strong>
            </div>
          </div>
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Upcoming appointments</h3>

                <p>
                  Your next medical appointments will appear here.
                </p>
              </div>

              <button
                onClick={() =>
                  navigate("/appointment-history")
                }
              >
                View all
              </button>
            </div>

            {upcomingAppointments.length === 0 ? (
              <div className="empty-state">
                <FaCalendarCheck />

                <h4>No upcoming appointments</h4>

                <p>
                  Book your first appointment with a specialist.
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/doctors")}
                >
                  Book Appointment
                </button>
              </div>
            ) : (
              <div className="appointment-list">
                {upcomingAppointments
                  .slice(0, 3)
                  .map((appointment) => (
                    <div
                      className="appointment-item"
                      key={appointment.id}
                    >
                      <div>
                        <h4>{appointment.doctor_name}</h4>
                        <p>{appointment.department}</p>
                      </div>

                      <div>
                        <strong>
                          {appointment.appointment_date}
                        </strong>

                        <span>
                          {appointment.appointment_time}
                        </span>
                      </div>

                      <span className="appointment-status">
                        {appointment.status}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Quick actions</h3>
                <p>Access common patient services.</p>
              </div>
            </div>

            <div className="quick-actions">
              <button onClick={() => navigate("/doctors")}>
                <FaUserMd />
                <span>Find a doctor</span>
              </button>

              <button onClick={() => navigate("/doctors")}>
                <FaCalendarCheck />
                <span>Book appointment</span>
              </button>

              <button
                onClick={() =>
                  navigate("/appointment-history")
                }
              >
                <FaHistory />
                <span>View history</span>
              </button>

              <button
                onClick={() =>
                  navigate("/patient-profile")
                }
              >
                <FaUserCircle />
                <span>Edit profile</span>
              </button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

export default PatientDashboard;