import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  FaArrowLeft,
  FaBriefcaseMedical,
  FaCalendarCheck,
  FaClock,
  FaGraduationCap,
  FaHeartbeat,
  FaPoundSign,
  FaUserMd,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/booking.css";

const availableTimes = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];

function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);

  const [formData, setFormData] = useState({
    appointment_date: "",
    appointment_time: "",
    reason: "",
  });

  const [loadingDoctor, setLoadingDoctor] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const loadDoctor = async () => {
      try {
        const response = await api.get(
          `/appointments/doctor/${doctorId}`
        );

        setDoctor(response.data.doctor);
      } catch (error) {
        console.error("Doctor load error:", error);

        setMessage(
          error.response?.data?.message ||
            "Unable to load doctor details."
        );

        setMessageType("error");
      } finally {
        setLoadingDoctor(false);
      }
    };

    loadDoctor();
  }, [doctorId]);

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
      !formData.appointment_date ||
      !formData.appointment_time
    ) {
      setMessage("Please select an appointment date and time.");
      setMessageType("error");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post(
        "/appointments",
        {
          doctor_id: Number(doctorId),
          appointment_date: formData.appointment_date,
          appointment_time: `${formData.appointment_time}:00`,
          reason: formData.reason.trim() || null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      setMessageType("success");

      setFormData({
        appointment_date: "",
        appointment_time: "",
        reason: "",
      });

      setTimeout(() => {
        navigate("/patient-dashboard");
      }, 1500);
    } catch (error) {
      console.error("Appointment booking error:", error);

      setMessage(
        error.response?.data?.message ||
          "Unable to book the appointment."
      );

      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  if (loadingDoctor) {
    return (
      <div className="booking-loading">
        <FaUserMd />
        <h2>Loading doctor...</h2>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="booking-loading">
        <h2>{message || "Doctor not found."}</h2>

        <Link className="btn btn-primary" to="/doctors">
          Return to doctors
        </Link>
      </div>
    );
  }

  return (
    <main className="booking-page">
      <header className="booking-header">
        <div className="container">
          <div className="booking-topbar">
            <Link className="booking-logo" to="/">
              <FaHeartbeat />
              <span>MediBook</span>
            </Link>

            <Link className="booking-back-link" to="/doctors">
              <FaArrowLeft />
              Back to doctors
            </Link>
          </div>

          <div className="booking-heading">
            <span>Appointment booking</span>
            <h1>Book your consultation</h1>
            <p>
              Select a suitable date and time for your appointment.
            </p>
          </div>
        </div>
      </header>

      <section className="booking-content">
        <div className="container">
          <div className="booking-grid">
            <article className="booking-doctor-card">
              <div className="booking-doctor-image">
                <FaUserMd />
              </div>

              <div className="booking-doctor-details">
                <span>{doctor.department}</span>

                <h2>{doctor.full_name}</h2>

                <p className="booking-specialisation">
                  {doctor.specialization || "Medical specialist"}
                </p>

                <div className="booking-detail">
                  <FaGraduationCap />
                  <p>{doctor.qualification}</p>
                </div>

                <div className="booking-detail">
                  <FaBriefcaseMedical />
                  <p>
                    {doctor.experience_years || 0} years experience
                  </p>
                </div>

                <div className="booking-detail">
                  <FaPoundSign />
                  <p>
                    £
                    {Number(
                      doctor.consultation_fee || 0
                    ).toFixed(2)}
                  </p>
                </div>

                {doctor.bio && (
                  <p className="booking-bio">{doctor.bio}</p>
                )}
              </div>
            </article>

            <section className="booking-form-card">
              <div className="booking-form-heading">
                <h2>Appointment details</h2>
                <p>Complete the form to request your appointment.</p>
              </div>

              {message && (
                <div
                  className={
                    messageType === "success"
                      ? "booking-message booking-success"
                      : "booking-message booking-error"
                  }
                >
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label
                    className="form-label"
                    htmlFor="appointment_date"
                  >
                    Appointment date *
                  </label>

                  <div className="booking-input-group">
                    <FaCalendarCheck />

                    <input
                      id="appointment_date"
                      name="appointment_date"
                      type="date"
                      min={today}
                      value={formData.appointment_date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    className="form-label"
                    htmlFor="appointment_time"
                  >
                    Appointment time *
                  </label>

                  <div className="booking-input-group">
                    <FaClock />

                    <select
                      id="appointment_time"
                      name="appointment_time"
                      value={formData.appointment_time}
                      onChange={handleChange}
                      className="booking-time-select"
                      required
                    >
                      <option value="">
                        Select appointment time
                      </option>

                      {availableTimes.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    className="form-label"
                    htmlFor="reason"
                  >
                    Reason for visit
                  </label>

                  <textarea
                    id="reason"
                    name="reason"
                    rows="5"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Briefly describe the reason for your appointment"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary booking-submit-button"
                  disabled={submitting}
                >
                  <FaCalendarCheck className="me-2" />

                  {submitting
                    ? "Booking appointment..."
                    : "Confirm Appointment"}
                </button>
              </form>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BookAppointment;