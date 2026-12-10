import express from "express";
import {
  GetTasks,
  CreateTask,
  UpdateTask,
  DeleteTask,
} from "../controllers/taskController.js";

const TaskRouter = express.Router();

TaskRouter.get("/getAll", GetTasks);
TaskRouter.post("/create", CreateTask);
TaskRouter.put("/update/:taskId", UpdateTask);
TaskRouter.delete("/delete/:taskId", DeleteTask);

export default TaskRouter;
