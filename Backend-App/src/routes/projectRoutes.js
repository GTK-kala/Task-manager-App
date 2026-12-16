import express from "express";
import {
  GetProjects,
  CreateProject,
} from "../controllers/projectController.js";

const router = express.Router();

router.get("/projects", GetProjects);
router.post("/projects", CreateProject);
export default router;
