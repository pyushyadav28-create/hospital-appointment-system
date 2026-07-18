import { FaUserMd, FaStar, FaCalendarCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

const doctors = [
  {
    name: "Dr Sarah Williams",
    specialty: "Cardiologist",
    experience: "12 years experience",
  },
  {
    name: "Dr James Anderson",
    specialty: "Neurologist",
    experience: "10 years experience",
  },
  {
    name: "Dr Priya Sharma",
    specialty: "Dermatologist",
    experience: "8 years experience",
  },
];

function Doctors() {
  return (
    <section className="section-padding" id="doctors">
      <div className="container">
        <div className="section-heading text-center">
          <span>Our Doctors</span>
          <h2>Meet experienced medical professionals</h2>
          <p>
            Book appointments with trusted specialists across multiple
            departments.
          </p>
        </div>

        <div className="row g-4">
          {doctors.map((doctor) => (
            <div className="col-md-6 col-lg-4" key={doctor.name}>
              <div className="doctor-card h-100">
                <div className="doctor-image">
                  <FaUserMd />
                </div>

                <div className="doctor-content">
                  <div className="doctor-rating">
                    <FaStar />
                    <span>4.9</span>
                  </div>

                  <h3>{doctor.name}</h3>
                  <p className="doctor-specialty">{doctor.specialty}</p>
                  <p>{doctor.experience}</p>

                  <Link className="btn btn-outline-primary w-100" to="/register">
                    <FaCalendarCheck className="me-2" />
                    Book Appointment
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Doctors; 