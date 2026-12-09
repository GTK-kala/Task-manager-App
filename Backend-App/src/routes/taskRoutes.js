import express from "express";
import { GetTasks } from "../controllers/taskController.js";

const TaskRouter = express.Router();

TaskRouter.get("/getAll", GetTasks);

export default TaskRouter;
