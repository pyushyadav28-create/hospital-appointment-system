import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Doctors from "../components/Doctors";
import Footer from "../components/Footer";
import "../styles/home.css";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Doctors />
      <Footer />
    </>
  );
}

export default Home;