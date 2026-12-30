import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import connection from "../config/db.js";

const Register = (req, res) => {
  try {
    const { name, email, password } = req.body;
    const check_sql = `SELECT
            email
        FROM
            users
        WHERE
            email = ?`;
    connection.query(check_sql, [email], (error, results) => {
      if (error) {
        res.status(500).json({
          message: "Internal server error",
        });
        console.log(error);
      } else {
        if (results.length > 0) {
          res.status(409).json({
            message: "Email already exists",
          });
        } else {
          const hashedPassword = bcryptjs.hashSync(password, 10);
          const insertSql = `INSERT INTO
                    users (name, email, password_hash)
                VALUES
                    (?, ?, ?)`;
          connection.query(
            insertSql,
            [name, email, hashedPassword],
            (error, results) => {
              if (error) {
                res.status(500).json({
                  message: "Internal server error",
                });
                console.log(error);
              } else {
                res.status(201).json({
                  message: "User registered successfully",
                  user: { id: results.insertId, name, email },
                });
              }
            },
          );
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
    console.log(error);
  }
};

const Login = (req, res) => {
  try {
    const { email, password } = req.body;
    const sql = `SELECT
            *
        FROM
            users
        WHERE
            email = ?`;
    connection.query(sql, [email], (error, results) => {
      if (error) {
        res.status(500).json({
          message: "Internal server error",
        });
        console.log(error);
      } else {
        const user = results[0];
        const isMatch = bcryptjs.compareSync(password, user.password_hash);
        if (results.length > 0 && isMatch) {
          const token = jwt.sign(
            {
              id: user.id,
              email: user.email,
              name: user.name,
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES },
          );
          const isProduction = process.env.NODE_ENV === "production";
          const cookie = {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
          };
          res
            .status(200)
            .cookie("token", token, cookie)
            .json({
              message: "Login successful",
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
              },
            });
        } else {
          res.status(401).json({
            message: "Invalid email or password",
          });
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const Logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export { Register, Login, Logout };
