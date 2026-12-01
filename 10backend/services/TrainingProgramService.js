// 2.3.1: checks and cleans what the admin sends.
// Returns { error } if something is wrong, or { data } if it is fine.
export function validateProgram(body) {
  const programName = String(body?.programName ?? "").trim();
  const description = String(body?.description ?? "").trim();
  const schedule = String(body?.schedule ?? "").trim();

  if (!programName) return { error: "Program name is required." };
  if (!description) return { error: "Description is required." };
  if (!schedule) return { error: "Schedule is required." };

  if (programName.length > 255) {
    return { error: "Program name must be 255 characters or less." };
  }
  if (schedule.length > 255) {
    return { error: "Schedule must be 255 characters or less." };
  }

  return { data: { programName, description, schedule } };
}