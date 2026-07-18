import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaBriefcaseMedical,
  FaCalendarCheck,
  FaGraduationCap,
  FaHeartbeat,
  FaPoundSign,
  FaSearch,
  FaUserMd,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const doctorResponse = await api.get("/doctors");
        const departmentResponse = await api.get("/departments");

        setDoctors(doctorResponse.data.doctors);
        setDepartments(departmentResponse.data.departments);
      } catch (error) {
        console.error(error);
        setMessage("Unable to load doctors.");
      } finally {
        setLoading(false);
      }
    };

    loadDoctors();
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.full_name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (doctor.specialization || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesDepartment =
        selectedDepartment === "" ||
        doctor.department === selectedDepartment;

      return matchesSearch && matchesDepartment;
    });
  }, [doctors, searchTerm, selectedDepartment]);

  return (
    <div className="doctors-page">
      <header className="doctors-header">
        <div className="container">

          <div className="doctors-topbar">
            <Link className="doctors-logo" to="/">
              <FaHeartbeat />
              <span>MediBook</span>
            </Link>

            <Link to="/patient-dashboard" className="doctors-back-link">
              <FaArrowLeft />
              Back
            </Link>
          </div>

          <div className="doctors-heading">
            <h1>Find Doctors</h1>
            <p>
              Search doctors by department or speciality and book your
              appointment online.
            </p>
          </div>

          <div className="doctor-filters">

            <div className="doctor-search">
              <FaSearch />

              <input
                type="text"
                placeholder="Search doctor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="">All Departments</option>

              {departments.map((department) => (
                <option
                  key={department.id}
                  value={department.name}
                >
                  {department.name}
                </option>
              ))}
            </select>

          </div>

        </div>
      </header>

      <section className="doctors-content">
        <div className="container">

          {loading && <h3>Loading doctors...</h3>}

          {!loading && message && (
            <h3>{message}</h3>
          )}

          {!loading && !message && (

            <div className="row">

              {filteredDoctors.map((doctor) => (

                <div
                  className="col-lg-4 col-md-6 mb-4"
                  key={doctor.id}
                >

                  <div className="directory-doctor-card">

                    <div className="directory-doctor-image">
                      <FaUserMd />
                    </div>

                    <div className="directory-doctor-content">

                      <span className="doctor-department">
                        {doctor.department}
                      </span>

                      <h3>{doctor.full_name}</h3>

                      <p className="doctor-specialisation">
                        {doctor.specialization}
                      </p>

                      <div className="doctor-detail">
                        <FaGraduationCap />
                        <span>
                          {doctor.qualification}
                        </span>
                      </div>

                      <div className="doctor-detail">
                        <FaBriefcaseMedical />
                        <span>
                          {doctor.experience_years} Years Experience
                        </span>
                      </div>

                      <div className="doctor-detail">
                        <FaPoundSign />
                        <span>
                          £{doctor.consultation_fee}
                        </span>
                      </div>

                      <Link
  className="btn btn-primary w-100 mt-3"
  to={`/book-appointment/${doctor.id}`}
>
  <FaCalendarCheck className="me-2" />
  Book Appointment
</Link>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>
      </section>
    </div>
  );
}

export default Doctors;