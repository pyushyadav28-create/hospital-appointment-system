const bcrypt = require("bcryptjs");
const db = require("../config/database");

exports.addDoctor = async (req, res) => {
  const {
    full_name,
    email,
    password,
    department_id,
    qualification,
    specialization,
    experience_years,
    consultation_fee,
    biography,
  } = req.body;

  if (
    !full_name ||
    !email ||
    !password ||
    !department_id ||
    !qualification
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Name, email, password, department and qualification are required.",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.beginTransaction((transactionError) => {
      if (transactionError) {
        console.error("Transaction error:", transactionError);

        return res.status(500).json({
          success: false,
          message: "Unable to start database transaction.",
        });
      }

      db.query(
        "SELECT id FROM users WHERE email = ?",
        [email],
        (emailError, existingUsers) => {
          if (emailError) {
            console.error("Email check error:", emailError);

            return db.rollback(() => {
              res.status(500).json({
                success: false,
                message: "Unable to check the email address.",
              });
            });
          }

          if (existingUsers.length > 0) {
            return db.rollback(() => {
              res.status(400).json({
                success: false,
                message: "A user with this email already exists.",
              });
            });
          }

          db.query(
            `INSERT INTO users (full_name, email, password, role)
             VALUES (?, ?, ?, 'doctor')`,
            [full_name, email, hashedPassword],
            (userError, userResult) => {
              if (userError) {
                console.error("User creation error:", userError);

                return db.rollback(() => {
                  res.status(500).json({
                    success: false,
                    message: "Unable to create the doctor account.",
                  });
                });
              }

              db.query(
                `INSERT INTO doctors
                (
                  user_id,
                  department_id,
                  qualification,
                  specialization,
                  experience_years,
                  consultation_fee,
                  bio
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [
                  userResult.insertId,
                  department_id,
                  qualification,
                  specialization || null,
                  experience_years || 0,
                  consultation_fee || 0,
                  biography || null,
                ],
                (doctorError, doctorResult) => {
                  if (doctorError) {
                    console.error("Doctor creation error:", doctorError);

                    return db.rollback(() => {
                      res.status(500).json({
                        success: false,
                        message: doctorError.message,
                      });
                    });
                  }

                  db.commit((commitError) => {
                    if (commitError) {
                      console.error("Commit error:", commitError);

                      return db.rollback(() => {
                        res.status(500).json({
                          success: false,
                          message: "Unable to save the doctor.",
                        });
                      });
                    }

                    return res.status(201).json({
                      success: true,
                      message: "Doctor added successfully.",
                      doctorId: doctorResult.insertId,
                    });
                  });
                }
              );
            }
          );
        }
      );
    });
  } catch (error) {
    console.error("Add doctor error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add the doctor.",
    });
  }
};
exports.getDashboardStats = (req, res) => {
  const queries = {
    doctors: `
      SELECT COUNT(*) AS total
      FROM users
      WHERE role = 'doctor'
    `,

    patients: `
      SELECT COUNT(*) AS total
      FROM users
      WHERE role = 'patient'
    `,

    appointments: `
      SELECT COUNT(*) AS total
      FROM appointments
    `,

    pending: `
      SELECT COUNT(*) AS total
      FROM appointments
      WHERE status = 'pending'
    `,
  };

  db.query(queries.doctors, (doctorError, doctorResult) => {
    if (doctorError) {
      console.error("Doctor count error:", doctorError);

      return res.status(500).json({
        success: false,
        message: "Unable to load dashboard statistics.",
      });
    }

    db.query(queries.patients, (patientError, patientResult) => {
      if (patientError) {
        console.error("Patient count error:", patientError);

        return res.status(500).json({
          success: false,
          message: "Unable to load dashboard statistics.",
        });
      }

      db.query(
        queries.appointments,
        (appointmentError, appointmentResult) => {
          if (appointmentError) {
            console.error(
              "Appointment count error:",
              appointmentError
            );

            return res.status(500).json({
              success: false,
              message: "Unable to load dashboard statistics.",
            });
          }

          db.query(queries.pending, (pendingError, pendingResult) => {
            if (pendingError) {
              console.error("Pending count error:", pendingError);

              return res.status(500).json({
                success: false,
                message: "Unable to load dashboard statistics.",
              });
            }

            return res.status(200).json({
              success: true,
              stats: {
                doctors: doctorResult[0].total,
                patients: patientResult[0].total,
                appointments: appointmentResult[0].total,
                pending: pendingResult[0].total,
              },
            });
          });
        }
      );
    });
  });
};
exports.getDashboardOverview = (req, res) => {
  const recentAppointmentsQuery = `
    SELECT
      appointments.id,
      appointments.appointment_date,
      appointments.appointment_time,
      appointments.status,
      patient_user.full_name AS patient_name,
      doctor_user.full_name AS doctor_name
    FROM appointments
    INNER JOIN patients
      ON appointments.patient_id = patients.id
    INNER JOIN users AS patient_user
      ON patients.user_id = patient_user.id
    INNER JOIN doctors
      ON appointments.doctor_id = doctors.id
    INNER JOIN users AS doctor_user
      ON doctors.user_id = doctor_user.id
    ORDER BY appointments.id DESC
    LIMIT 5
  `;

  const recentDoctorsQuery = `
    SELECT
      doctors.id,
      users.full_name,
      users.email,
      departments.name AS department,
      doctors.qualification,
      doctors.specialization
    FROM doctors
    INNER JOIN users
      ON doctors.user_id = users.id
    INNER JOIN departments
      ON doctors.department_id = departments.id
    ORDER BY doctors.id DESC
    LIMIT 5
  `;

  db.query(
    recentAppointmentsQuery,
    (appointmentError, recentAppointments) => {
      if (appointmentError) {
        console.error(
          "Recent appointments error:",
          appointmentError
        );

        return res.status(500).json({
          success: false,
          message: "Unable to load dashboard overview.",
        });
      }

      db.query(
        recentDoctorsQuery,
        (doctorError, recentDoctors) => {
          if (doctorError) {
            console.error(
              "Recent doctors error:",
              doctorError
            );

            return res.status(500).json({
              success: false,
              message: "Unable to load dashboard overview.",
            });
          }

          return res.status(200).json({
            success: true,
            recentAppointments,
            recentDoctors,
          });
        }
      );
    }
  );
};