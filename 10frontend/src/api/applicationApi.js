import { API_URL, clearInventoryToken } from "../utils/auth";

function getInventoryAuthToken() {
  try {
    const admin = JSON.parse(sessionStorage.getItem("inventoryAdmin") || "null");
    return admin?.token || "";
  } catch {
    return "";
  }
}

function handleUnauthorized() {
  sessionStorage.removeItem("inventoryAdmin");
  clearInventoryToken();
  window.location.assign("/signin");
}

const NETWORK_ERROR =
  "Can't reach the server. Make sure the backend is running on port 3000.";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getInventoryAuthToken()}`,
        ...options.headers,
      },
    });
  } catch {
    throw new Error(NETWORK_ERROR);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) handleUnauthorized();
    throw new Error(
      data.message || data.error || "Something went wrong (" + response.status + ").",
    );
  }
  return data;
}

export async function getApplications() {
  const rows = await request("/api/applications");
  return Array.isArray(rows) ? rows : [];
}

export const setApplicationStatus = (id, status) =>
  request(`/api/applications/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });

export async function openApplicationFile(id, fileName) {
  const tab = window.open("", "_blank");

  try {
    let response;
    try {
      response = await fetch(`${API_URL}/api/applications/${id}/file`, {
        headers: { Authorization: `Bearer ${getInventoryAuthToken()}` },
      });
    } catch {
      throw new Error(NETWORK_ERROR);
    }

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) handleUnauthorized();
      throw new Error(data.message || "Can't open the file.");
    }

    const url = URL.createObjectURL(await response.blob());

    if (tab) {
      tab.location.href = url;
    } else {
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName || "application-file";
      link.click();
    }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (err) {
    if (tab) tab.close();
    throw err;
  }
}

// 2.3.2 added: delete a trainee account with all of their applications and files
export const deleteTrainee = (traineeId) =>
  request(`/api/applications/trainee/${traineeId}`, { method: "DELETE" });