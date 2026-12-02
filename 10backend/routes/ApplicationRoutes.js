import express from "express"; //2.3.2 added: for file download
import {
  listApplicants,
  changeStatus,
  downloadApplicationFile,
} from "../controllers/ApplicationController.js";
import { requireInventory } from "../utils/inventoryAuth.js";
import { deleteTrainee } from "../controllers/ApplicationController.js";// added for 2.3.2: delete a trainee account with all of their applications
const router = express.Router();

router.use("/applications", requireInventory);

router.get("/applications", listApplicants);
router.put("/applications/:id/status", changeStatus);
router.get("/applications/:id/file", downloadApplicationFile);

router.delete("/applications/trainee/:traineeId", deleteTrainee);// added 2.3.2 deletion  
export default router;