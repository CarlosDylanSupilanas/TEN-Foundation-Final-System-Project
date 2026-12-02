import pool from "../config/db.js"; //2.3.2 added: for file download

export async function getApplicantsWithDetails() {
  const [rows] = await pool.query(
    `SELECT a.id,
            a.trainee_id AS traineeId,
            a.program,
            a.status,
            a.file_original_name AS fileName,
            t.name AS traineeName
     FROM application a
     JOIN trainee t ON t.trainee_id = a.trainee_id
     ORDER BY a.id DESC`,
  );
  return rows;
}

export async function setStatusById(id, status) {
  const [result] = await pool.query(
    "UPDATE application SET status = ? WHERE id = ?",
    [status, id],
  );
  return result.affectedRows;
}

export async function getFileInfo(id) {
  const [rows] = await pool.query(
    `SELECT file_name AS storedName, file_original_name AS originalName
     FROM application WHERE id = ?`,
    [id],
  );
  return rows[0];
}