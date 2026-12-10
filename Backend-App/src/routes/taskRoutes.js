import express from "express";
import { GetTasks, CreateTask } from "../controllers/taskController.js";

const TaskRouter = express.Router();

TaskRouter.get("/getAll", GetTasks);
TaskRouter.post("/create", CreateTask);

export default TaskRouter;
