import {
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaStethoscope,
  FaAllergies,
  FaUserMd,
} from "react-icons/fa";

const services = [
  {
    title: "Cardiology",
    description: "Specialist heart and cardiovascular care.",
    icon: <FaHeartbeat />,
  },
  {
    title: "Neurology",
    description: "Diagnosis and treatment for nervous system conditions.",
    icon: <FaBrain />,
  },
  {
    title: "Orthopaedics",
    description: "Care for bones, joints and musculoskeletal conditions.",
    icon: <FaBone />,
  },
  {
    title: "General Medicine",
    description: "Everyday healthcare and general consultations.",
    icon: <FaStethoscope />,
  },
  {
    title: "Dermatology",
    description: "Professional care for skin, hair and nail conditions.",
    icon: <FaAllergies />,
  },
  {
    title: "Specialist Care",
    description: "Access qualified specialists across departments.",
    icon: <FaUserMd />,
  },
];

function Services() {
  return (
    <section className="section-padding bg-light" id="services">
      <div className="container">
        <div className="section-heading text-center">
          <span>Our Services</span>
          <h2>Healthcare for every stage of life</h2>
          <p>
            Explore our departments and find the right specialist for your
            needs.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-4" key={service.title}>
              <div className="service-card h-100">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#doctors">Find specialist</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;