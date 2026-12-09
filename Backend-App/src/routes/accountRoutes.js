import express from "express";
import { Register, Login } from "../controllers/accountController.js";

const AccountRouter = express.Router();

AccountRouter.post("/login", Login);
AccountRouter.post("/register", Register);

export default AccountRouter;
