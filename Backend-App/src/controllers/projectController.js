import connection from "../config/db.js";

const GetProjects = async (req, res) => {
  try {
    const { userId } = req.query;
    const sql = `SELECT
            *
        FROM
            projects
        WHERE
            user_id = ?`;
    connection.query(sql, [userId], (error, results) => {
      if (error) {
        console.error("Error fetching projects:", error);
        res.status(500).json({ error: "Failed to fetch projects" });
      } else {
        res.json(results);
      }
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
};

export { GetProjects };
