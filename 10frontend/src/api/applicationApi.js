import { API_URL, getUserToken } from "../utils/auth"; // swap getUserToken for your admin token getter if it is different

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getUserToken()}`,
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Can't reach the server. Make sure the backend is running on port 3000.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.error || "Something went wrong (" + response.status + ").");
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