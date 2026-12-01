import pool from "../config/db.js";

// Admin: all trainee applications, newest first.
// Assumes tables: applications(id, trainee_id, program, status) and trainees(id, name)
export async function getAllApplications() {
  const [rows] = await pool.query(
    `SELECT a.id,
            a.program,
            a.status,
            t.name AS traineeName
     FROM applications a
     JOIN trainees t ON t.id = a.trainee_id
     ORDER BY a.id DESC`,
  );
  return rows;
}

// Admin: change one application's status, returns rows changed (0 = not found)
export async function updateApplicationStatus(id, status) {
  const [result] = await pool.query(
    "UPDATE applications SET status = ? WHERE id = ?",
    [status, id],
  );
  return result.affectedRows;
}
