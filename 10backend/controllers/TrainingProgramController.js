import {
  getAllPrograms,
  getProgramById,
  createProgram,
  updateProgram,
  deleteProgram,
} from "../models/TrainingProgramModel.js";
import { validateProgram } from "../services/TrainingProgramService.js";

// GET /api/training-programs  (admin page and 3.2.1 both use this)
export async function listPrograms(req, res) {
  try {
    res.json(await getAllPrograms());
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// GET /api/training-programs/:id
export async function viewProgram(req, res) {
  try {
    const program = await getProgramById(req.params.id);
    if (!program) {
      return res.status(404).json({ message: "Training program not found." });
    }
    res.json(program);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// POST /api/training-programs
export async function addProgram(req, res) {
  try {
    const { error, data } = validateProgram(req.body);
    if (error) return res.status(400).json({ message: error });

    const id = await createProgram(
      data.programName,
      data.description,
      data.schedule,
    );
    res.status(201).json({ id, ...data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// PUT /api/training-programs/:id
export async function editProgram(req, res) {
  try {
    const { error, data } = validateProgram(req.body);
    if (error) return res.status(400).json({ message: error });

    const changed = await updateProgram(
      req.params.id,
      data.programName,
      data.description,
      data.schedule,
    );
    if (changed === 0) {
      return res.status(404).json({ message: "Training program not found." });
    }
    res.json({ id: Number(req.params.id), ...data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// DELETE /api/training-programs/:id
export async function removeProgram(req, res) {
  try {
    const deleted = await deleteProgram(req.params.id);
    if (deleted === 0) {
      return res.status(404).json({ message: "Training program not found." });
    }
    res.json({ message: "Training program deleted." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}