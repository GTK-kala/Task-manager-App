import bcrypt from "bcryptjs";
import connection from "../config/db.js";

const GetUser = (req, res) => {
  try {
    // Get authenticated user ID from JWT middleware
    const userId = req.user.id;

    const sql = `SELECT
            id,
            name,
            email
        FROM
            users
        WHERE
            id = ?
    `;

    connection.query(sql, [userId], (error, results) => {
      if (error) {
        console.error("Error fetching user:", error);

        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        success: true,
        user: results[0],
      });
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const UpdateUserName = (req, res) => {
  try {
    const { userId } = req.params;
    const { name } = req.body;
    const sql = `UPDATE users
        SET
            name = ?
        WHERE
            id = ?`;
    connection.query(sql, [name, userId], (error, results) => {
      if (error) {
        console.error("Error updating user:", error);
        res.status(500).json({
          error: "Failed to update user",
        });
      } else {
        res.status(200).json({
          message: "User updated successfully",
          user: { id: userId, name },
        });
      }
    });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
};
const UpdateUserPassword = (req, res) => {
  const { userId } = req.params;
  const { currentPassword, newPassword } = req.body;
  try {
    const sql = `SELECT
            password_hash
        FROM
            users
        WHERE
            id = ?`;
    connection.query(sql, userId, (err, results) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Failed to fetch admin",
          error: err.message,
        });
      } else {
        const hashedPassword = results[0].password_hash;
        const isMatch = bcrypt.compareSync(currentPassword, hashedPassword);
        if (!isMatch) {
          return res.status(400).json({
            message: "Current password is incorrect",
          });
        } else {
          const newHashedPassword = bcrypt.hashSync(newPassword, 10);
          const update_sql = `UPDATE users
              SET
                  password_hash = ?
              WHERE
                  id = ?`;
          connection.query(
            update_sql,
            [newHashedPassword, userId],
            (err, results) => {
              if (err) {
                console.log(err);
                return res.status(500).json({
                  message: "Failed to update password",
                  error: err.message,
                });
              } else {
                res.status(200).json({
                  message: "Password updated successfully",
                });
              }
            },
          );
        }
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to update password",
      error: error.message,
    });
  }
};
const DeleteUser = (req, res) => {
  try {
    const { userId } = req.params;
    const sql = `DELETE FROM users
        WHERE
            id = ?`;
    connection.query(sql, [userId], (error, results) => {
      if (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ error: "Failed to delete user" });
      } else {
        res.status(200).json({ message: "User deleted successfully" });
      }
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ error: "Failed to delete user" });
  }
};

export { GetUser, UpdateUserName, UpdateUserPassword, DeleteUser };
