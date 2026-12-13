import express from "express";
import {
  GetTasks,
  CreateTask,
  UpdateTask,
  DeleteTask,
} from "../controllers/taskController.js";
import { VerifyToken } from "../middleware/authMiddleware.js";

const TaskRouter = express.Router();

TaskRouter.get("/getAll", VerifyToken, GetTasks);
TaskRouter.post("/create", VerifyToken, CreateTask);
TaskRouter.put("/update/:taskId", VerifyToken, UpdateTask);
TaskRouter.delete("/delete/:taskId", VerifyToken, DeleteTask);

export default TaskRouter;
