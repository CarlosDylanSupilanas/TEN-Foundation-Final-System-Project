import express from "express";
import {
  listApplications,
  changeStatus,

} from "../controllers/ApplicationController.js";

// 2.3.2 added: new controller functions and the admin login check
import { listApplicants, updateApplicantStatus } from "../controllers/ApplicationController.js";
import { requireAuth } from "./authRoutes.js";

const router = express.Router();

// Admin manages trainee applications
router.get("/applications", listApplications);
router.put("/applications/:id/status", changeStatus);

// 2.3.2 added: admin-only routes (these run first)
router.get("/applications", requireAuth, listApplicants);
router.put("/applications/:id/status", requireAuth, updateApplicantStatus);

export default router;
