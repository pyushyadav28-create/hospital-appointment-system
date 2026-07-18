import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaCalendarCheck,
  FaCheck,
  FaCheckCircle,
  FaClock,
  FaHeartbeat,
  FaSearch,
  FaSignOutAlt,
  FaTimes,
  FaUserCircle,
  FaUserMd,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/doctorDashboard.css";

function DoctorDashboard() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadAppointments = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await api.get("/appointments/doctor", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments(response.data.appointments || []);
    } catch (error) {
      console.error("Doctor appointments error:", error);

      setMessage(
        error.response?.data?.message ||
          "Unable to load your appointments."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const updateStatus = async (appointmentId, status) => {
    const token = localStorage.getItem("token");

    try {
      await api.patch(
        `/appointments/doctor/${appointmentId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments((currentAppointments) =>
        currentAppointments.map((appointment) =>
          appointment.id === appointmentId
            ? { ...appointment, status }
            : appointment
        )
      );

      setMessage("Appointment status updated successfully.");
      setMessageType("success");
    } catch (error) {
      console.error("Doctor status update error:", error);

      setMessage(
        error.response?.data?.message ||
          "Unable to update appointment status."
      );
      setMessageType("error");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const selectFilter = (status) => {
    setStatusFilter(status);
    setSearchTerm("");

    setTimeout(() => {
      document
        .getElementById("doctor-appointments")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };

  const stats = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter(
        (appointment) => appointment.status === "pending"
      ).length,
      approved: appointments.filter(
        (appointment) => appointment.status === "approved"
      ).length,
      completed: appointments.filter(
        (appointment) => appointment.status === "completed"
      ).length,
      cancelled: appointments.filter(
        (appointment) => appointment.status === "cancelled"
      ).length,
    };
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    const searchValue = searchTerm.trim().toLowerCase();

    return appointments.filter((appointment) => {
      const patientName =
        appointment.patient_name?.toLowerCase() || "";

      const patientEmail =
        appointment.patient_email?.toLowerCase() || "";

      const reason =
        appointment.reason?.toLowerCase() || "";

      const matchesSearch =
        patientName.includes(searchValue) ||
        patientEmail.includes(searchValue) ||
        reason.includes(searchValue);

      const matchesStatus =
        statusFilter === "all" ||
        appointment.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [appointments, searchTerm, statusFilter]);

  const getStatusClass = (status) => {
    switch (status) {
      case "approved":
        return "doctor-status approved";

      case "completed":
        return "doctor-status completed";

      case "cancelled":
        return "doctor-status cancelled";

      default:
        return "doctor-status pending";
    }
  };

  const getPanelTitle = () => {
    switch (statusFilter) {
      case "pending":
        return "Pending Requests";

      case "approved":
        return "Approved Appointments";

      case "completed":
        return "Completed Appointments";

      case "cancelled":
        return "Cancelled Appointments";

      default:
        return "All Appointments";
    }
  };

  return (
    <main className="doctor-dashboard-page">
      <aside className="doctor-sidebar">
        <div>
          <div className="doctor-sidebar-logo">
            <FaHeartbeat />
            <span>MediBook</span>
          </div>

          <div className="doctor-sidebar-profile">
            <FaUserCircle />

            <div>
              <strong>
                {storedUser?.full_name || "Doctor"}
              </strong>
              <span>Medical Professional</span>
            </div>
          </div>

          <nav className="doctor-sidebar-nav">
            <button
              type="button"
              className={
                statusFilter === "all" ? "active" : ""
              }
              onClick={() => selectFilter("all")}
            >
              <FaCalendarCheck />
              Dashboard
            </button>

            <button
              type="button"
              className={
                statusFilter === "pending" ? "active" : ""
              }
              onClick={() => selectFilter("pending")}
            >
              <FaClock />
              Pending Requests
            </button>

            <button
              type="button"
              className={
                statusFilter === "approved" ? "active" : ""
              }
              onClick={() => selectFilter("approved")}
            >
              <FaCalendarAlt />
              Approved
            </button>

            <button
              type="button"
              className={
                statusFilter === "completed" ? "active" : ""
              }
              onClick={() => selectFilter("completed")}
            >
              <FaCheckCircle />
              Completed
            </button>
          </nav>
        </div>

        <button
          type="button"
          className="doctor-logout-button"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Log Out
        </button>
      </aside>

      <section className="doctor-dashboard-main">
        <header className="doctor-dashboard-header">
          <div>
            <p>Doctor Dashboard</p>

            <h1>
              Welcome, {storedUser?.full_name || "Doctor"}
            </h1>

            <span>
              Manage your patients and appointments.
            </span>
          </div>

          <div className="doctor-header-profile">
            <FaUserMd />

            <div>
              <strong>
                {storedUser?.full_name || "Doctor"}
              </strong>

              <span>{storedUser?.email || ""}</span>
            </div>
          </div>
        </header>

        <section className="doctor-welcome-card">
          <div>
            <span>Today&apos;s overview</span>

            <h2>
              Deliver better care with everything in one place.
            </h2>

            <p>
              Review appointment requests, manage consultations and
              keep your schedule organised.
            </p>

            <button
              type="button"
              onClick={() => selectFilter("pending")}
              className="btn btn-light"
            >
              <FaClock className="me-2" />
              Review pending requests
            </button>
          </div>

          <FaUserMd className="doctor-welcome-icon" />
        </section>

        <section className="doctor-statistics">
          <article
            className="doctor-stat-card"
            onClick={() => selectFilter("all")}
          >
            <div className="doctor-stat-icon total">
              <FaCalendarCheck />
            </div>

            <div>
              <span>Total appointments</span>
              <strong>{stats.total}</strong>
            </div>
          </article>

          <article
            className="doctor-stat-card"
            onClick={() => selectFilter("pending")}
          >
            <div className="doctor-stat-icon pending">
              <FaClock />
            </div>

            <div>
              <span>Pending</span>
              <strong>{stats.pending}</strong>
            </div>
          </article>

          <article
            className="doctor-stat-card"
            onClick={() => selectFilter("approved")}
          >
            <div className="doctor-stat-icon approved">
              <FaCalendarAlt />
            </div>

            <div>
              <span>Approved</span>
              <strong>{stats.approved}</strong>
            </div>
          </article>

          <article
            className="doctor-stat-card"
            onClick={() => selectFilter("completed")}
          >
            <div className="doctor-stat-icon completed">
              <FaCheckCircle />
            </div>

            <div>
              <span>Completed</span>
              <strong>{stats.completed}</strong>
            </div>
          </article>
        </section>

        {message && (
          <div
            className={
              messageType === "success"
                ? "doctor-message success"
                : "doctor-message error"
            }
          >
            {message}
          </div>
        )}

        <section
          className="doctor-appointments-panel"
          id="doctor-appointments"
        >
          <div className="doctor-panel-heading">
            <div>
              <h2>{getPanelTitle()}</h2>

              <p>
                View and manage appointments assigned to you.
              </p>
            </div>

            <span>
              {filteredAppointments.length} result
              {filteredAppointments.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="doctor-filters">
            <div className="doctor-search-field">
              <FaSearch />

              <input
                type="text"
                placeholder="Search patient, email or reason..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                selectFilter(event.target.value)
              }
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {loading ? (
            <div className="doctor-empty-state">
              <FaCalendarCheck />
              <h3>Loading appointments...</h3>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="doctor-empty-state">
              <FaCalendarCheck />
              <h3>No {statusFilter === "all" ? "" : statusFilter} appointments found</h3>

              <p>
                Try selecting another status or changing your search.
              </p>

              {statusFilter !== "all" && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => selectFilter("all")}
                >
                  Show all appointments
                </button>
              )}
            </div>
          ) : (
            <div className="doctor-appointment-list">
              {filteredAppointments.map((appointment) => (
                <article
                  className="doctor-appointment-card"
                  key={appointment.id}
                >
                  <div className="doctor-patient-avatar">
                    <FaUserCircle />
                  </div>

                  <div className="doctor-patient-details">
                    <div className="doctor-patient-title">
                      <div>
                        <h3>{appointment.patient_name}</h3>
                        <p>{appointment.patient_email}</p>
                      </div>

                      <span
                        className={getStatusClass(
                          appointment.status
                        )}
                      >
                        {appointment.status}
                      </span>
                    </div>

                    <div className="doctor-appointment-information">
                      <span>
                        <FaCalendarAlt />
                        {appointment.appointment_date}
                      </span>

                      <span>
                        <FaClock />
                        {appointment.appointment_time}
                      </span>
                    </div>

                    <div className="doctor-appointment-reason">
                      <strong>Reason for visit</strong>

                      <p>
                        {appointment.reason || "Not provided"}
                      </p>
                    </div>

                    <div className="doctor-appointment-actions">
                      <button
                        type="button"
                        className="doctor-action-button approve"
                        disabled={
                          appointment.status === "approved"
                        }
                        onClick={() =>
                          updateStatus(
                            appointment.id,
                            "approved"
                          )
                        }
                      >
                        <FaCheck />
                        Approve
                      </button>

                      <button
                        type="button"
                        className="doctor-action-button complete"
                        disabled={
                          appointment.status === "completed"
                        }
                        onClick={() =>
                          updateStatus(
                            appointment.id,
                            "completed"
                          )
                        }
                      >
                        <FaCheckCircle />
                        Complete
                      </button>

                      <button
                        type="button"
                        className="doctor-action-button cancel"
                        disabled={
                          appointment.status === "cancelled"
                        }
                        onClick={() =>
                          updateStatus(
                            appointment.id,
                            "cancelled"
                          )
                        }
                      >
                        <FaTimes />
                        Cancel
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default DoctorDashboard;