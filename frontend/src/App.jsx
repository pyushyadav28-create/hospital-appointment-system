import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppointmentHistory from "./pages/AppointmentHistory";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";

import DoctorsPage from "./pages/Doctors";
import NotFound from "./pages/NotFound";
import AddDoctor from "./pages/AddDoctor";
import BookAppointment from "./pages/BookAppointment";
import AdminAppointments from "./pages/AdminAppointments";
import AdminDashboard from "./pages/AdminDashboard";
import PatientProfile from "./pages/PatientProfile";
function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/patient-dashboard" element={<PatientDashboard />} />
  
  <Route path="/doctors" element={<DoctorsPage />} />
  <Route
    path="/book-appointment/:doctorId"
    element={<BookAppointment />}
  />
  <Route
    path="/appointment-history"
    element={<AppointmentHistory />}
  />
  <Route
  path="/admin-dashboard"
  element={<AdminDashboard />}
/>
  <Route
  path="/admin/appointments"
  element={<AdminAppointments />}
/>
<Route
  path="/doctor-dashboard"
  element={<DoctorDashboard />}
/>
<Route
  path="/admin/doctors/add"
  element={<AddDoctor />}
/>
<Route
  path="/patient-profile"
  element={<PatientProfile />}
/>
  <Route path="*" element={<NotFound />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;