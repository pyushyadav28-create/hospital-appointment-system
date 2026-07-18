const express = require("express");
const adminController = require("../controllers/adminController");
const {
  verifyToken,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/doctors",
  verifyToken,
  adminOnly,
  adminController.addDoctor
);
router.get(
  "/dashboard-stats",
  verifyToken,
  adminOnly,
  adminController.getDashboardStats
);
router.get(
  "/dashboard-overview",
  verifyToken,
  adminOnly,
  adminController.getDashboardOverview
);
module.exports = router;