import express from "express";

import {
  GetUser,
  DeleteUser,
  UpdateUserName,
  UpdateUserPassword,
} from "../controllers/userController.js";

import { Register, Login, Logout } from "../controllers/accountController.js";

import { VerifyToken } from "../middleware/authMiddleware.js";

const AccountRouter = express.Router();

AccountRouter.post("/login", Login);
AccountRouter.post("/register", Register);
AccountRouter.post("/logout", Logout);

AccountRouter.get("/me", VerifyToken, GetUser);

AccountRouter.delete("/delete/:userId", VerifyToken, DeleteUser);
AccountRouter.put("/update/name/:userId", VerifyToken, UpdateUserName);
AccountRouter.put("/update/password/:userId", VerifyToken, UpdateUserPassword);

export default AccountRouter;
