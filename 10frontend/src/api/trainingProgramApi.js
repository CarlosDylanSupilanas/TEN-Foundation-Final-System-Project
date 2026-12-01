// 2.3.1: talks to the backend. 3.2.1 can import from this file too.
export const TRAINING_PROGRAM_URL = "http://localhost:3000/api/training-programs";

async function request(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("Can't reach the server. Make sure the backend is running on port 3000.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong (" + response.status + ").");
  }
  return data;
}

const jsonOptions = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export async function getPrograms() {
  const rows = await request(TRAINING_PROGRAM_URL);
  return Array.isArray(rows) ? rows : [];
}

export const addProgram = (program) =>
  request(TRAINING_PROGRAM_URL, jsonOptions("POST", program));

export const editProgram = (id, program) =>
  request(TRAINING_PROGRAM_URL + "/" + id, jsonOptions("PUT", program));

export const deleteProgram = (id) =>
  request(TRAINING_PROGRAM_URL + "/" + id, { method: "DELETE" });