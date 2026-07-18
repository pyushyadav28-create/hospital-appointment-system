const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/database");

exports.register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone,
      gender,
      date_of_birth,
      address,
      emergency_contact,
    } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Full name, email and password are required.",
      });
    }

    db.query(
      "SELECT id FROM users WHERE email = ?",
      [email],
      async (error, users) => {
        if (error) {
          console.error("Registration database error:", error);

          return res.status(500).json({
            success: false,
            message: "Unable to register. Please try again.",
          });
        }

        if (users.length > 0) {
          return res.status(400).json({
            success: false,
            message: "Email already exists.",
          });
        }

        try {
          const hashedPassword = await bcrypt.hash(password, 10);

          db.query(
            `INSERT INTO users (full_name, email, password, role)
             VALUES (?, ?, ?, ?)`,
            [full_name, email, hashedPassword, "patient"],
            (userError, userResult) => {
              if (userError) {
                console.error("User creation error:", userError);

                return res.status(500).json({
                  success: false,
                  message: "Unable to register. Please try again.",
                });
              }

              const userId = userResult.insertId;

              db.query(
                `INSERT INTO patients
                 (
                   user_id,
                   phone,
                   gender,
                   date_of_birth,
                   address,
                   emergency_contact
                 )
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                  userId,
                  phone || null,
                  gender || null,
                  date_of_birth || null,
                  address || null,
                  emergency_contact || null,
                ],
                (patientError) => {
                  if (patientError) {
                    console.error("Patient creation error:", patientError);

                    return res.status(500).json({
                      success: false,
                      message: "Unable to create patient profile.",
                    });
                  }

                  return res.status(201).json({
                    success: true,
                    message: "Patient registered successfully.",
                  });
                }
              );
            }
          );
        } catch (hashError) {
          console.error("Password hashing error:", hashError);

          return res.status(500).json({
            success: false,
            message: "Unable to register. Please try again.",
          });
        }
      }
    );
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register. Please try again.",
    });
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  db.query(
    `SELECT id, full_name, email, password, role, is_active
     FROM users
     WHERE email = ?`,
    [email],
    async (error, users) => {
      if (error) {
        console.error("Login database error:", error);

        return res.status(500).json({
          success: false,
          message: "Unable to log in. Please try again.",
        });
      }

      if (users.length === 0) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password.",
        });
      }

      const user = users[0];

      if (!user.is_active) {
        return res.status(403).json({
          success: false,
          message: "Your account has been deactivated.",
        });
      }

      try {
        const passwordMatches = await bcrypt.compare(
          password,
          user.password
        );

        if (!passwordMatches) {
          return res.status(401).json({
            success: false,
            message: "Invalid email or password.",
          });
        }

        const token = jwt.sign(
          {
            userId: user.id,
            role: user.role,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "1d",
          }
        );

        return res.status(200).json({
          success: true,
          message: "Login successful.",
          token,
          user: {
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
          },
        });
      } catch (comparisonError) {
        console.error("Password comparison error:", comparisonError);

        return res.status(500).json({
          success: false,
          message: "Unable to log in. Please try again.",
        });
      }
    }
  );
};