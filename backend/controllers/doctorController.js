const db = require("../config/database");

exports.getDoctors = (req, res) => {
  const sql = `
    SELECT
      doctors.id,
      users.full_name,
      departments.name AS department,
      doctors.qualification,
      doctors.experience_years,
      doctors.consultation_fee
    FROM doctors
    JOIN users ON doctors.user_id = users.id
    JOIN departments
      ON doctors.department_id = departments.id
    ORDER BY users.full_name;
  `;

  db.query(sql, (error, results) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }

    res.json({
      success: true,
      doctors: results,
    });
  });
};