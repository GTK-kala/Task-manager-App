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
        if (results.length === 0) {
          res.status(404).json({
            error: "No projects found for the specified user",
          });
        } else {
          res.status(200).json(results);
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
    console.log(name, description, status, due, color);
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
            id: results.insertId,
            userId,
            name,
            description,
            status,
            due_at,
          });
        }
      },
    );
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({ error: "Failed to create project" });
  }
};

export { GetProjects, CreateProject };
