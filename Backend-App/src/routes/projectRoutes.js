import express from "express";
import {
  GetProjects,
  CreateProject,
  UpdateProject,
  DeleteProject,
} from "../controllers/projectController.js";

const router = express.Router();

router.get("/getAll", GetProjects);
router.post("/create", CreateProject);
router.put("/update/:projectId", UpdateProject);
router.delete("/delete/:projectId", DeleteProject);
export default router;
