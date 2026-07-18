const express = require("express");
const patientController = require("../controllers/patientController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/profile",
  verifyToken,
  patientController.getProfile
);

router.put(
  "/profile",
  verifyToken,
  patientController.updateProfile
);

router.put(
  "/change-password",
  verifyToken,
  patientController.changePassword
);

module.exports = router;