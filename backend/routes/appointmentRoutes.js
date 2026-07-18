const express = require("express");
const appointmentController = require("../controllers/appointmentController");

const {
  verifyToken,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Patient books appointment
router.post(
  "/",
  verifyToken,
  appointmentController.createAppointment
);

// Patient appointments
router.get(
  "/patient",
  verifyToken,
  appointmentController.getPatientAppointments
);

// Appointment history
router.get(
  "/history",
  verifyToken,
  appointmentController.getPatientAppointments
);

// Doctor details
router.get(
  "/doctor/:id",
  appointmentController.getDoctorById
);

// ===== ADMIN ROUTES =====

// Get all appointments
router.get(
  "/admin/all",
  verifyToken,
  adminOnly,
  appointmentController.getAllAppointments
);

// Update appointment status
router.patch(
  "/admin/:id/status",
  verifyToken,
  adminOnly,
  appointmentController.updateAppointmentStatus
);
router.get(
  "/doctor",
  verifyToken,
  appointmentController.getDoctorAppointments
);
router.patch(
  "/doctor/:id/status",
  verifyToken,
  appointmentController.updateDoctorAppointmentStatus
);

module.exports = router;