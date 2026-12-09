import connection from "../config/db.js";

const GetTasks = (req, res) => {
  try {
    const { userId } = req.query;
    const sql = `SELECT
            *
        FROM
            tasks
        WHERE
            user_id = ?`;
    connection.query(sql, [userId], (error, results) => {
      if (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).json({
          error: "Internal Server Error",
        });
      } else {
        if (results.length === 0) {
          res.status(404).json({
            error: "No tasks found for the specified user",
          });
        } else {
          res.status(200).json(results);
        }
      }
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { GetTasks };
