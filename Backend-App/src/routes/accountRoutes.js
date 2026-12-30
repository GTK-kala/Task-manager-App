import express from "express";

import {
  GetUser,
  UpdateUser,
  DeleteUser,
} from "../controllers/userController.js";

import { Register, Login, Logout } from "../controllers/accountController.js";

import { VerifyToken } from "../middleware/authMiddleware.js";

const AccountRouter = express.Router();

AccountRouter.post("/login", Login);
AccountRouter.post("/register", Register);
AccountRouter.post("/logout", Logout);

AccountRouter.get("/me", VerifyToken, GetUser);

AccountRouter.put("/update/:userId", VerifyToken, UpdateUser);
AccountRouter.delete("/delete/:userId", VerifyToken, DeleteUser);

export default AccountRouter;
