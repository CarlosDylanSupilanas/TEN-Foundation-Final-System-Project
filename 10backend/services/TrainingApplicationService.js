// 3.2.1: checks what the trainee sends.
// Returns { error } if something is wrong, or { data } if it is fine.
export function validateApplication(body) {
  const programId = Number(body?.programId);

  if (!Number.isInteger(programId) || programId <= 0) {
    return { error: "Please select a training program." };
  }

  return { data: { programId } };
}