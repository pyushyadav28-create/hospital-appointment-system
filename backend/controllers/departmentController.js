const db = require("../config/database");

exports.getDepartments = (req, res) => {
  db.query(
    `SELECT id, name, description
     FROM departments
     ORDER BY name`,
    (error, departments) => {
      if (error) {
        console.error("Department fetch error:", error);

        return res.status(500).json({
          success: false,
          message: "Unable to load departments.",
        });
      }

      return res.status(200).json({
        success: true,
        departments,
      });
    }
  );
};