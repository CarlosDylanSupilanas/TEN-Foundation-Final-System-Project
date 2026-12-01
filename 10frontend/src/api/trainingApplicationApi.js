const BASE = "http://localhost:3000/api";

// CHANGE THIS if your sign-in stores the token under another name
function authHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: "Bearer " + token } : {}),
  };
}

async function handle(res) {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || "Request failed.");
  return body;
}

// 3.2.1: submit an application for the selected program
export async function submitApplication(programId) {
  const res = await fetch(BASE + "/training-applications", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ programId }),
  });
  return handle(res);
}

// 3.2.1: the logged-in trainee's own applications
export async function getMyApplications() {
  const res = await fetch(BASE + "/training-applications/mine", {
    headers: authHeaders(),
  });
  return handle(res);
}