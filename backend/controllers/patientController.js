const bcrypt = require("bcryptjs");
const db = require("../config/database");

exports.getProfile = (req, res) => {
  const userId = req.user.userId;

  const sql = `
    SELECT
      users.id AS user_id,
      users.full_name,
      users.email,
      patients.id AS patient_id,
      patients.phone,
      patients.date_of_birth,
      patients.gender,
      patients.address,
      patients.emergency_contact
    FROM users
    INNER JOIN patients
      ON users.id = patients.user_id
    WHERE users.id = ?
  `;

  db.query(sql, [userId], (error, results) => {
    if (error) {
      console.error("Patient profile error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to load patient profile.",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      profile: results[0],
    });
  });
};

exports.updateProfile = (req, res) => {
  const userId = req.user.userId;

  const {
    full_name,
    phone,
    date_of_birth,
    gender,
    address,
    emergency_contact,
  } = req.body;

  if (!full_name) {
    return res.status(400).json({
      success: false,
      message: "Full name is required.",
    });
  }

  db.beginTransaction((transactionError) => {
    if (transactionError) {
      return res.status(500).json({
        success: false,
        message: "Unable to start profile update.",
      });
    }

    db.query(
      "UPDATE users SET full_name = ? WHERE id = ?",
      [full_name, userId],
      (userError) => {
        if (userError) {
          return db.rollback(() => {
            res.status(500).json({
              success: false,
              message: "Unable to update user details.",
            });
          });
        }

        db.query(
          `UPDATE patients
           SET
             phone = ?,
             date_of_birth = ?,
             gender = ?,
             address = ?,
             emergency_contact = ?
           WHERE user_id = ?`,
          [
            phone || null,
            date_of_birth || null,
            gender || null,
            address || null,
            emergency_contact || null,
            userId,
          ],
          (patientError) => {
            if (patientError) {
              return db.rollback(() => {
                res.status(500).json({
                  success: false,
                  message: "Unable to update patient profile.",
                });
              });
            }

            db.commit((commitError) => {
              if (commitError) {
                return db.rollback(() => {
                  res.status(500).json({
                    success: false,
                    message: "Unable to save profile changes.",
                  });
                });
              }

              return res.status(200).json({
                success: true,
                message: "Profile updated successfully.",
              });
            });
          }
        );
      }
    );
  });
};

exports.changePassword = async (req, res) => {
  const userId = req.user.userId;
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Current and new password are required.",
    });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({
      success: false,
      message: "New password must contain at least 8 characters.",
    });
  }

  db.query(
    "SELECT password FROM users WHERE id = ?",
    [userId],
    async (error, users) => {
      if (error || users.length === 0) {
        return res.status(500).json({
          success: false,
          message: "Unable to verify the current password.",
        });
      }

      const passwordMatches = await bcrypt.compare(
        currentPassword,
        users[0].password
      );

      if (!passwordMatches) {
        return res.status(401).json({
          success: false,
          message: "Current password is incorrect.",
        });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      db.query(
        "UPDATE users SET password = ? WHERE id = ?",
        [hashedPassword, userId],
        (updateError) => {
          if (updateError) {
            return res.status(500).json({
              success: false,
              message: "Unable to change password.",
            });
          }

          return res.status(200).json({
            success: true,
            message: "Password changed successfully.",
          });
        }
      );
    }
  );
};