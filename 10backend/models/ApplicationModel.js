import pool from "../config/db.js";

// Admin: all trainee applications, newest first.
// Assumes tables: applications(id, trainee_id, program, status) and trainees(id, name)
export async function getAllApplications() {
  const [rows] = await pool.query(
    `SELECT a.id, a.program, a.status, t.name AS traineeName
 FROM application a
 JOIN trainee t ON t.trainee_id = a.trainee_id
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


// 2.3.2 added: gets all applications with the applicant's name, email, contact and address
export async function getApplicantsWithDetails() {
  const [rows] = await pool.query(
    `SELECT a.id,
            a.trainee_id AS traineeId,
            a.program,
            a.status,
            t.name AS traineeName,
            t.email,
            t.contact,
            t.address
     FROM application a
     JOIN trainee t ON t.trainee_id = a.trainee_id
     ORDER BY a.id DESC`,
  );
  return rows;
}

// 2.3.2 added: changes the status of one application (0 = not found)
export async function setStatusById(id, status) {
  const [result] = await pool.query(
    "UPDATE application SET status = ? WHERE id = ?",
    [status, id],
  );
  return result.affectedRows;
}