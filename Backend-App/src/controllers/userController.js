import connection from "../config/db.js";

const UpdateUser = (req, res) => {
  try {
    const { userId } = req.params;
    const { name, email, password } = req.body;
    const sql = `UPDATE users
        SET
            name = ?,
            email = ?,
            password = ?
        WHERE
            id = ?`;
    connection.query(sql, [name, email, password, userId], (error, results) => {
      if (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ error: "Failed to update user" });
      } else {
        res.status(200).json({ message: "User updated successfully" });
      }
    });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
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

export { UpdateUser, DeleteUser };
