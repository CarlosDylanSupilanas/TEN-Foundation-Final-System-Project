import express from "express";
import {
  listPrograms,
  viewProgram,
  addProgram,
  editProgram,
  removeProgram,
} from "../controllers/TrainingProgramController.js";

const router = express.Router();

// 2.3.1 Manage Training Programs
router.get("/training-programs", listPrograms);
router.get("/training-programs/:id", viewProgram);
router.post("/training-programs", addProgram);
router.put("/training-programs/:id", editProgram);
router.delete("/training-programs/:id", removeProgram);

export default router;