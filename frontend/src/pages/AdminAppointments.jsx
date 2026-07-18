import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarCheck,
  FaCheck,
  FaHeartbeat,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";
import api from "../services/api";

function AdminAppointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadAppointments = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await api.get("/appointments/admin/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments(response.data.appointments);
    } catch (error) {
      console.error("Admin appointments error:", error);

      setMessage(
        error.response?.data?.message ||
          "Unable to load appointments."
      );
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
        `/appointments/admin/${appointmentId}/status`,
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
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to update appointment."
      );
    }
  };

  return (
    <main className="container-fluid py-5 px-4">
      <button
        className="btn btn-link mb-3"
        onClick={() => navigate("/admin-dashboard")}
      >
        <FaArrowLeft className="me-2" />
        Back to dashboard
      </button>

      <div className="d-flex align-items-center gap-2 mb-4">
        <FaHeartbeat />
        <h1 className="m-0">Manage Appointments</h1>
      </div>

      {message && (
        <div className="alert alert-danger">{message}</div>
      )}

      {loading ? (
        <p>Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <div className="alert alert-info">
          No appointments found.
        </div>
      ) : (
        <div className="table-responsive">
  <table className="table table-striped table-bordered align-middle">
            <thead className="table-primary">
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.patient_name}</td>
                  <td>{appointment.doctor_name}</td>
                  <td>{appointment.department}</td>
                  <td>{appointment.appointment_date}</td>
                  <td>{appointment.appointment_time}</td>
                  <td>{appointment.reason || "-"}</td>
                  <td>
                    <span className="badge bg-secondary">
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() =>
                          updateStatus(appointment.id, "approved")
                        }
                      >
                        <FaCheck className="me-1" />
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          updateStatus(appointment.id, "cancelled")
                        }
                      >
                        <FaTimes className="me-1" />
                        Cancel
                      </button>

                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          updateStatus(appointment.id, "completed")
                        }
                      >
                        <FaCheckCircle className="me-1" />
                        Complete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default AdminAppointments;