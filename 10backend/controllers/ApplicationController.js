import path from "path"; //2.3.2 added: for file download
import { getApplicantList } from "../services/ApplicationService.js";
import { setStatusById, getFileInfo } from "../models/ApplicationModel.js";
import fs from "fs/promises";
import { deleteTraineeAccount } from "../models/ApplicationModel.js";
const STATUSES = ["Pending", "For CI", "Accepted", "Rejected"];

const toId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

// GET /api/applications
export async function listApplicants(req, res) {
  try {
    res.json(await getApplicantList());
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// PUT /api/applications/:id/status
export async function changeStatus(req, res) {
  try {
    const id = toId(req.params.id);
    const status = String(req.body?.status ?? "");

    if (!id) return res.status(400).json({ message: "Invalid application." });
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const changed = await setStatusById(id, status);
    if (changed === 0) {
      return res.status(404).json({ message: "Application not found." });
    }
    res.json({ id, status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// GET /api/applications/:id/file
export async function downloadApplicationFile(req, res) {
  try {
    const id = toId(req.params.id);
    if (!id) return res.status(400).json({ message: "Invalid application." });

    const info = await getFileInfo(id);
    if (!info || !info.storedName) {
      return res.status(404).json({ message: "No file was uploaded." });
    }

    const fullPath = path.resolve("uploads", path.basename(info.storedName));
    res.setHeader(
      "Content-Disposition",
      `inline; filename*=UTF-8''${encodeURIComponent(info.originalName || info.storedName)}`,
    );
    res.sendFile(fullPath, (err) => {
      if (err && !res.headersSent) {
        res.status(404).json({ message: "The file is missing on the server." });
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// DELETE /api/applications/trainee/:traineeId
// Deletes the account, all of their applications and their uploaded files
export async function deleteTrainee(req, res) {
  try {
    const traineeId = toId(req.params.traineeId);
    if (!traineeId) return res.status(400).json({ message: "Invalid trainee." });

    const files = await deleteTraineeAccount(traineeId);
    if (files === null) {
      return res.status(404).json({ message: "Trainee not found." });
    }

    // The database rows are gone, now remove the files from the uploads folder
    await Promise.all(
      files.map((name) =>
        fs.unlink(path.resolve("uploads", path.basename(name))).catch(() => {}),
      ),
    );

    res.json({ message: "Trainee account deleted." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}