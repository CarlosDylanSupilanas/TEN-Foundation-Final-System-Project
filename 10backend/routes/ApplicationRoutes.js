import express from "express";
import {
  listApplications,
  changeStatus,
} from "../controllers/ApplicationController.js";

const router = express.Router();

// Admin manages trainee applications
router.get("/applications", listApplications);
router.put("/applications/:id/status", changeStatus);

export default router;
