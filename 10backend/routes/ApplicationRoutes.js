import express from "express"; //2.3.2 added: for file download
import {
  listApplicants,
  changeStatus,
  downloadApplicationFile,
} from "../controllers/ApplicationController.js";
import { requireInventory } from "../utils/inventoryAuth.js";

const router = express.Router();

router.use("/applications", requireInventory);

router.get("/applications", listApplicants);
router.put("/applications/:id/status", changeStatus);
router.get("/applications/:id/file", downloadApplicationFile);

export default router;