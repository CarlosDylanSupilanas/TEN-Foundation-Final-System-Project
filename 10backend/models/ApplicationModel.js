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

// 2.3.2 added: delete a trainee account with all of their applications.
// Returns the saved file names (to delete from disk), or null if the account does not exist.
export async function deleteTraineeAccount(traineeId) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [files] = await conn.query(
      "SELECT file_name AS storedName FROM application WHERE trainee_id = ?",
      [traineeId],
    );
    await conn.query("DELETE FROM application WHERE trainee_id = ?", [traineeId]);
    const [result] = await conn.query("DELETE FROM trainee WHERE trainee_id = ?", [traineeId]);

    if (result.affectedRows === 0) {
      await conn.rollback();
      return null;
    }

    await conn.commit();
    return files.map((f) => f.storedName).filter(Boolean);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}