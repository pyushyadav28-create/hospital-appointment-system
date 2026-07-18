import { Link } from "react-router-dom";
import { FaCalendarCheck, FaUserMd, FaHospital } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-75">
          <div className="col-lg-6">
            <span className="hero-badge">Trusted healthcare platform</span>

            <h1 className="hero-title">
              Your health deserves the right care at the right time.
            </h1>

            <p className="hero-description">
              Find experienced doctors, check their availability and book
              appointments online with ease.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <Link className="btn btn-primary btn-lg" to="/register">
                <FaCalendarCheck className="me-2" />
                Book Appointment
              </Link>

              <a className="btn btn-outline-primary btn-lg" href="#doctors">
                Find a Doctor
              </a>
            </div>

            <div className="hero-stats row g-3 mt-4">
              <div className="col-4">
                <div className="stat-item">
                  <FaUserMd />
                  <strong>100+</strong>
                  <span>Doctors</span>
                </div>
              </div>

              <div className="col-4">
                <div className="stat-item">
                  <FaHospital />
                  <strong>20+</strong>
                  <span>Departments</span>
                </div>
              </div>

              <div className="col-4">
                <div className="stat-item">
                  <FaCalendarCheck />
                  <strong>15K+</strong>
                  <span>Appointments</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mt-5 mt-lg-0">
            <div className="hero-visual">
              <div className="hero-doctor-card">
                <FaUserMd className="doctor-illustration" />
                <h3>Expert medical care</h3>
                <p>Qualified doctors across multiple specialties.</p>
              </div>

              <div className="floating-card floating-card-one">
                <FaCalendarCheck />
                <div>
                  <strong>Easy Booking</strong>
                  <span>Choose your preferred time</span>
                </div>
              </div>

              <div className="floating-card floating-card-two">
                <FaHospital />
                <div>
                  <strong>Trusted Clinics</strong>
                  <span>Quality care near you</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;