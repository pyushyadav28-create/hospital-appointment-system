const db = require("../config/database");

exports.createAppointment = (req, res) => {
  const userId = req.user.userId;

  const {
    doctor_id,
    appointment_date,
    appointment_time,
    reason,
  } = req.body;

  if (!doctor_id || !appointment_date || !appointment_time) {
    return res.status(400).json({
      success: false,
      message: "Doctor, appointment date and time are required.",
    });
  }

  db.query(
    "SELECT id FROM patients WHERE user_id = ?",
    [userId],
    (patientError, patients) => {
      if (patientError) {
        console.error("Patient lookup error:", patientError);

        return res.status(500).json({
          success: false,
          message: "Unable to identify the patient.",
        });
      }

      if (patients.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Patient profile not found.",
        });
      }

      const patientId = patients[0].id;

      db.query(
        `SELECT id
         FROM appointments
         WHERE doctor_id = ?
           AND appointment_date = ?
           AND appointment_time = ?
           AND status IN ('pending', 'approved')`,
        [doctor_id, appointment_date, appointment_time],
        (slotError, existingAppointments) => {
          if (slotError) {
            console.error("Appointment slot check error:", slotError);

            return res.status(500).json({
              success: false,
              message: "Unable to check appointment availability.",
            });
          }

          if (existingAppointments.length > 0) {
            return res.status(409).json({
              success: false,
              message: "This appointment time is already booked.",
            });
          }

          db.query(
            `INSERT INTO appointments
             (
               patient_id,
               doctor_id,
               appointment_date,
               appointment_time,
               reason,
               status
             )
             VALUES (?, ?, ?, ?, ?, 'pending')`,
            [
              patientId,
              doctor_id,
              appointment_date,
              appointment_time,
              reason || null,
            ],
            (appointmentError, result) => {
              if (appointmentError) {
                console.error(
                  "Appointment creation error:",
                  appointmentError
                );

                return res.status(500).json({
                  success: false,
                  message: "Unable to book the appointment.",
                });
              }

              return res.status(201).json({
                success: true,
                message: "Appointment booked successfully.",
                appointmentId: result.insertId,
              });
            }
          );
        }
      );
    }
  );
};

exports.getDoctorById = (req, res) => {
  const doctorId = req.params.id;

  const sql = `
    SELECT
      doctors.id,
      users.full_name,
      users.email,
      departments.name AS department,
      doctors.qualification,
      doctors.specialization,
      doctors.experience_years,
      doctors.consultation_fee,
      doctors.bio
    FROM doctors
    INNER JOIN users
      ON doctors.user_id = users.id
    INNER JOIN departments
      ON doctors.department_id = departments.id
    WHERE doctors.id = ?
      AND users.is_active = 1
  `;

  db.query(sql, [doctorId], (error, doctors) => {
    if (error) {
      console.error("Doctor details error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to load doctor details.",
      });
    }

    if (doctors.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    return res.status(200).json({
      success: true,
      doctor: doctors[0],
    });
  });
};
exports.getPatientAppointments = (req, res) => {
  const userId = req.user.userId;

  db.query(
    "SELECT id FROM patients WHERE user_id = ?",
    [userId],
    (patientError, patients) => {
      if (patientError) {
        console.error("Patient lookup error:", patientError);

        return res.status(500).json({
          success: false,
          message: "Unable to identify the patient.",
        });
      }

      if (patients.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Patient profile not found.",
        });
      }

      const patientId = patients[0].id;

      const sql = `
        SELECT
          appointments.id,
          appointments.appointment_date,
          appointments.appointment_time,
          appointments.reason,
          appointments.status,
          users.full_name AS doctor_name,
          departments.name AS department
        FROM appointments
        INNER JOIN doctors
          ON appointments.doctor_id = doctors.id
        INNER JOIN users
          ON doctors.user_id = users.id
        INNER JOIN departments
          ON doctors.department_id = departments.id
        WHERE appointments.patient_id = ?
        ORDER BY
          appointments.appointment_date ASC,
          appointments.appointment_time ASC
      `;

      db.query(sql, [patientId], (error, appointments) => {
        if (error) {
          console.error("Appointment fetch error:", error);

          return res.status(500).json({
            success: false,
            message: "Unable to load appointments.",
          });
        }

        const stats = {
          total: appointments.length,
          upcoming: appointments.filter(
            (appointment) =>
              appointment.status === "pending" ||
              appointment.status === "approved"
          ).length,
          completed: appointments.filter(
            (appointment) => appointment.status === "completed"
          ).length,
          cancelled: appointments.filter(
            (appointment) => appointment.status === "cancelled"
          ).length,
        };

        return res.status(200).json({
          success: true,
          stats,
          appointments,
        });
      });
    }
  );
};
exports.getAllAppointments = (req, res) => {
  const sql = `
    SELECT
      appointments.id,
      appointments.appointment_date,
      appointments.appointment_time,
      appointments.reason,
      appointments.status,
      patient_user.full_name AS patient_name,
      doctor_user.full_name AS doctor_name,
      departments.name AS department
    FROM appointments
    INNER JOIN patients
      ON appointments.patient_id = patients.id
    INNER JOIN users AS patient_user
      ON patients.user_id = patient_user.id
    INNER JOIN doctors
      ON appointments.doctor_id = doctors.id
    INNER JOIN users AS doctor_user
      ON doctors.user_id = doctor_user.id
    INNER JOIN departments
      ON doctors.department_id = departments.id
    ORDER BY
      appointments.appointment_date ASC,
      appointments.appointment_time ASC
  `;

  db.query(sql, (error, appointments) => {
    if (error) {
      console.error("Admin appointment fetch error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to load appointments.",
      });
    }

    return res.status(200).json({
      success: true,
      appointments,
    });
  });
};

exports.updateAppointmentStatus = (req, res) => {
  const appointmentId = req.params.id;
  const { status } = req.body;

  const allowedStatuses = [
    "pending",
    "approved",
    "cancelled",
    "completed",
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid appointment status.",
    });
  }

  db.query(
    "UPDATE appointments SET status = ? WHERE id = ?",
    [status, appointmentId],
    (error, result) => {
      if (error) {
        console.error("Status update error:", error);

        return res.status(500).json({
          success: false,
          message: "Unable to update appointment status.",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Appointment status updated successfully.",
      });
    }
  );
};
exports.getDoctorAppointments = (req, res) => {
  const userId = req.user.userId;

  db.query(
    "SELECT id FROM doctors WHERE user_id = ?",
    [userId],
    (doctorError, doctors) => {
      if (doctorError) {
        console.error("Doctor lookup error:", doctorError);

        return res.status(500).json({
          success: false,
          message: "Unable to identify the doctor.",
        });
      }

      if (doctors.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Doctor profile not found.",
        });
      }

      const doctorId = doctors[0].id;

      const sql = `
        SELECT
          appointments.id,
          appointments.appointment_date,
          appointments.appointment_time,
          appointments.reason,
          appointments.status,
          patient_user.full_name AS patient_name,
          patient_user.email AS patient_email
        FROM appointments
        INNER JOIN patients
          ON appointments.patient_id = patients.id
        INNER JOIN users AS patient_user
          ON patients.user_id = patient_user.id
        WHERE appointments.doctor_id = ?
        ORDER BY
          appointments.appointment_date ASC,
          appointments.appointment_time ASC
      `;

      db.query(sql, [doctorId], (error, appointments) => {
        if (error) {
          console.error("Doctor appointments error:", error);

          return res.status(500).json({
            success: false,
            message: "Unable to load doctor appointments.",
          });
        }

        return res.status(200).json({
          success: true,
          appointments,
        });
      });
    }
  );
};
exports.updateDoctorAppointmentStatus = (req, res) => {
  const userId = req.user.userId;
  const appointmentId = req.params.id;
  const { status } = req.body;

  const allowedStatuses = ["approved", "completed", "cancelled"];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid appointment status.",
    });
  }

  db.query(
    "SELECT id FROM doctors WHERE user_id = ?",
    [userId],
    (doctorError, doctors) => {
      if (doctorError) {
        console.error("Doctor lookup error:", doctorError);

        return res.status(500).json({
          success: false,
          message: "Unable to identify the doctor.",
        });
      }

      if (doctors.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Doctor profile not found.",
        });
      }

      const doctorId = doctors[0].id;

      db.query(
        `UPDATE appointments
         SET status = ?
         WHERE id = ?
           AND doctor_id = ?`,
        [status, appointmentId, doctorId],
        (updateError, result) => {
          if (updateError) {
            console.error("Doctor status update error:", updateError);

            return res.status(500).json({
              success: false,
              message: "Unable to update appointment status.",
            });
          }

          if (result.affectedRows === 0) {
            return res.status(404).json({
              success: false,
              message:
                "Appointment not found or not assigned to this doctor.",
            });
          }

          return res.status(200).json({
            success: true,
            message: "Appointment status updated successfully.",
          });
        }
      );
    }
  );
};