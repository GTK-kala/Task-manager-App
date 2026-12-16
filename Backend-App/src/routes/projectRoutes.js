import express from "express";
import {
  GetProjects,
  CreateProject,
} from "../controllers/projectController.js";

const router = express.Router();

router.get("/getAll", GetProjects);
router.post("/create", CreateProject);
export default router;
