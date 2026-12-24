import connection from "../config/db.js";

const GetTasks = (req, res) => {
  try {
    const { userId } = req.query;
    const sql = `SELECT
            t.position,
            ROW_NUMBER() OVER (
                ORDER BY
                    t.created_at DESC
            ) AS task_number,
            t.id,
            t.title,
            DATE_FORMAT (t.due_at, '%b %d') AS due,
            t.priority,
            p.name
        FROM
            tasks t
            LEFT JOIN projects p ON t.project_id = p.id
        WHERE
            t.user_id = ?
        LIMIT
            7`;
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
          res.status(200).json({
            massage: "All Tasks",
            tasks: results,
          });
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
    const { title, projectId, priority, due } = req.body;
    const sql = `INSERT INTO
            tasks (user_id, title, project_id, priority, due_at)
        VALUES
            (?, ?, ?, ?, ?)`;
    connection.query(
      sql,
      [userId, title, projectId, priority, due],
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

const UpdateTask = (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, project, priority, due } = req.body;
    const sql = `UPDATE tasks
        SET
            title = ?,
            project = ?,
            priority = ?,
            due = ?
        WHERE
            id = ?`;
    connection.query(
      sql,
      [title, project, priority, due, taskId],
      (error, results) => {
        if (error) {
          console.error("Error updating task:", error);
          res.status(500).json({
            error: "Internal Server Error",
          });
        } else {
          res.status(200).json({
            message: "Task updated successfully",
          });
        }
      },
    );
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const DeleteTask = (req, res) => {
  try {
    const { taskId } = req.params;
    const sql = `DELETE FROM tasks
        WHERE
            id = ?`;
    connection.query(sql, [taskId], (error, results) => {
      if (error) {
        console.error("Error deleting task:", error);
        res.status(500).json({
          error: "Internal Server Error",
        });
      } else {
        res.status(200).json({
          message: "Task deleted successfully",
        });
      }
    });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { GetTasks, CreateTask, UpdateTask, DeleteTask };
