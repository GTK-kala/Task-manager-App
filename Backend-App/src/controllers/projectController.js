import connection from "../config/db.js";

const GetProjects = async (req, res) => {
  try {
    const { userId } = req.query;
    const sql = `SELECT
            p.id,
            p.name,
            p.description,
            p.status,
            DATE_FORMAT (p.due_at, '%b %d') AS due,
            p.color,
            COUNT(t.id) AS total_tasks,
            COUNT(
                CASE
                    WHEN t.completed_at IS NOT NULL THEN 1
                END
            ) AS completed_tasks,
            COUNT(
                CASE
                    WHEN t.completed_at IS NULL THEN 1
                END
            ) AS pending_tasks,
            COALESCE(
                ROUND(
                    COUNT(
                        CASE
                            WHEN t.completed_at IS NOT NULL THEN 1
                        END
                    ) * 100.0 / NULLIF(COUNT(t.id), 0),
                    0
                ),
                0
            ) AS progress
        FROM
            projects p
            LEFT JOIN tasks t ON p.id = t.project_id
        WHERE
            p.user_id = ?
        GROUP BY
            p.id`;
    connection.query(sql, [userId], (error, results) => {
      if (error) {
        console.error("Error fetching projects:", error);
        res.status(500).json({ error: "Failed to fetch projects" });
      } else {
        if (results.length === 0) {
          res.status(404).json({
            error: "No projects found for the specified user",
          });
        } else {
          res.status(200).json({
            message: "All Projects",
            projects: results,
          });
        }
      }
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
};

const CreateProject = (req, res) => {
  try {
    const { userId } = req.query;
    const { name, description, status, due, color } = req.body;
    const sql = `INSERT INTO
            projects (
                user_id,
                name,
                description,
                status,
                due_at,
                color
            )
        VALUES
            (?, ?, ?, ?, ?, ?)`;

    connection.query(
      sql,
      [userId, name, description, status, due, color],
      (error, results) => {
        if (error) {
          console.error("Error creating project:", error);
          res.status(500).json({ error: "Failed to create project" });
        } else {
          res.status(201).json({
            message: "Project created successfully",
            projectId: results.insertId,
          });
        }
      },
    );
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({ error: "Failed to create project" });
  }
};

const UpdateProject = (req, res) => {
  try {
    const { projectId } = req.params;
    const { name, description, status, due, color } = req.body;
    const sql = `UPDATE
            projects
        SET
            name = ?,
            description = ?,
            status = ?,
            due_at = ?,
            color = ?
        WHERE
            id = ?`;

    connection.query(
      sql,
      [name, description, status, due, color, projectId],
      (error, results) => {
        if (error) {
          console.error("Error updating project:", error);
          res.status(500).json({ error: "Failed to update project" });
        } else {
          res.status(200).json({
            message: "Project updated successfully",
          });
        }
      },
    );
  } catch (error) {
    console.error("Error updating project:", error);
    res.status(500).json({ error: "Failed to update project" });
  }
};

const DeleteProject = (req, res) => {
  try {
    const { projectId } = req.params;
    const sql = `DELETE FROM
            projects
        WHERE
            id = ?`;

    connection.query(sql, [projectId], (error, results) => {
      if (error) {
        console.error("Error deleting project:", error);
        res.status(500).json({ error: "Failed to delete project" });
      } else {
        res.status(200).json({
          message: "Project deleted successfully",
        });
      }
    });
  } catch (error) {
    console.error("Error deleting project:", error);
    res.status(500).json({ error: "Failed to delete project" });
  }
};

export { GetProjects, CreateProject, UpdateProject, DeleteProject };
