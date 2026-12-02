// 2.3.2 added: service for the admin application list (separate from 3.2.1)
import {
  getApplicantsWithDetails,
  setStatusById,
} from "../models/ApplicationModel.js";

// 2.3.2 added: the 4 statuses the admin is allowed to use
const STATUSES = ["Pending", "For CI", "Accepted", "Rejected"];

// 2.3.2 added: gets the list of applicants for the admin.
export async function getApplicantList() {
  return await getApplicantsWithDetails();
}

// 2.3.2 added: checks the new status, then saves it.
// Returns { error, code } if something is wrong, or { data } if it worked.
export async function setApplicationStatus(id, status) {
  const newStatus = String(status ?? "");

  if (!STATUSES.includes(newStatus)) {
    return { error: "Invalid status.", code: 400 };
  }

  const changed = await setStatusById(id, newStatus);
  if (changed === 0) {
    return { error: "Application not found.", code: 404 };
  }

  return { data: { id: Number(id), status: newStatus } };
}