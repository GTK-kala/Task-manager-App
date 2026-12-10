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

const CreateTask = (req, res) => {
  try {
    const { userId } = req.query;
    const { title, project, priority, due } = req.body;
    const sql = `INSERT INTO
            tasks (user_id, title, project, priority, due)
        VALUES
            (?, ?, ?, ?, ?)`;
    connection.query(
      sql,
      [userId, title, project, priority, due],
      (error, results) => {
        if (error) {
          console.error("Error creating task:", error);
          res.status(500).json({
            error: "Internal Server Error",
          });
        } else {
          res.status(201).json({
            message: "Task created successfully",
            taskId: results.insertId,
          });
        }
      },
    );
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { GetTasks, CreateTask };
