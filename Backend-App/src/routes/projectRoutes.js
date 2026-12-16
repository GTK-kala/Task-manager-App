import express from "express";
import { GetProjects } from "../controllers/projectController.js";

const router = express.Router();

router.get("/projects", GetProjects);

export default router;
