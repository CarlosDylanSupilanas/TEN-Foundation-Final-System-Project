// 2.3.2 added: new import for the service
import {
  getApplicantList,
  setApplicationStatus,
} from "../services/ApplicationService.js";
import {
  getAllApplications,
  updateApplicationStatus,
} from "../models/ApplicationModel.js";

const STATUSES = ["Pending", "For CI", "Accepted", "Rejected"];

// GET /api/applications
export async function listApplications(req, res) {
  try {
    res.json(await getAllApplications());
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// PUT /api/applications/:id/status
export async function changeStatus(req, res) {
  try {
    const status = String(req.body?.status ?? "");
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const changed = await updateApplicationStatus(req.params.id, status);
    if (changed === 0) {
      return res.status(404).json({ message: "Application not found." });
    }
    res.json({ id: Number(req.params.id), status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}



// 2.3.2 added: sends the list of applicants to the admin
export async function listApplicants(req, res) {
  try {
    res.json(await getApplicantList());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

// 2.3.2 added: changes the status of one application through the service
export async function updateApplicantStatus(req, res) {
  try {
    const result = await setApplicationStatus(req.params.id, req.body?.status);

    if (result.error) {
      return res.status(result.code).json({ error: result.error });
    }
    res.json(result.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}