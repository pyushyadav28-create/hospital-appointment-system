const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const adminRoutes = require("./routes/adminRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const db = require("./config/database");
const appointmentRoutes = require("./routes/appointmentRoutes");
const app = express();
const patientRoutes = require("./routes/patientRoutes");

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/patient", patientRoutes);
app.get("/", (req, res) => {
  res.send("MediBook API is running");
});

app.get("/api/test-db", (req, res) => {
  db.query("SELECT 1 AS result", (error, results) => {
    if (error) {
      console.error(error);

      return res.status(500).send("Database connection failed");
    }

    res.json({
      success: true,
      message: "Database connection is working",
      result: results[0].result
    });
  });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});