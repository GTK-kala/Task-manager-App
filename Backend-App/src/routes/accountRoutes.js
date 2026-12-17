import express from "express";
import { Register, Login } from "../controllers/accountController.js";
import { UpdateUser, DeleteUser } from "../controllers/userController.js";

const AccountRouter = express.Router();

AccountRouter.post("/login", Login);
AccountRouter.post("/register", Register);
AccountRouter.put("/update/:userId", UpdateUser);
AccountRouter.delete("/delete/:userId", DeleteUser);

export default AccountRouter;
