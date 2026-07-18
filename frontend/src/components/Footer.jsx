import { Link } from "react-router-dom";
import { FaHeartbeat, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="footer-brand">
              <FaHeartbeat />
              <span>MediBook</span>
            </div>

            <p>
              A simple and secure way to find doctors and manage medical
              appointments online.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <a href="#services">Services</a>
            <a href="#doctors">Doctors</a>
          </div>

          <div className="col-6 col-lg-2">
            <h5>Account</h5>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          <div className="col-lg-4">
            <h5>Contact</h5>
            <p><FaPhoneAlt /> 0121 000 0000</p>
            <p><FaEnvelope /> support@medibook.com</p>
            <p><FaMapMarkerAlt /> Birmingham, United Kingdom</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MediBook. Built by Pyush Yadav.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;