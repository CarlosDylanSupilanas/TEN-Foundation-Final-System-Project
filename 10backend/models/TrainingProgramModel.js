import pool from "../config/db.js";

// 2.3.1: all programs, newest first. 3.2.1 also reads this list.
export async function getAllPrograms() {
  const [rows] = await pool.query(
    `SELECT id,
            program_name AS programName,
            description,
            schedule,
            created_at AS createdAt
     FROM training_programs
     ORDER BY id DESC`,
  );
  return rows;
}

// 2.3.1: one program by id (undefined if it does not exist)
export async function getProgramById(id) {
  const [rows] = await pool.query(
    `SELECT id,
            program_name AS programName,
            description,
            schedule,
            created_at AS createdAt
     FROM training_programs
     WHERE id = ?`,
    [id],
  );
  return rows[0];
}

// 2.3.1: add a program, returns the new id
export async function createProgram(programName, description, schedule) {
  const [result] = await pool.query(
    "INSERT INTO training_programs (program_name, description, schedule) VALUES (?, ?, ?)",
    [programName, description, schedule],
  );
  return result.insertId;
}

// 2.3.1: edit a program, returns how many rows changed (0 = not found)
export async function updateProgram(id, programName, description, schedule) {
  const [result] = await pool.query(
    "UPDATE training_programs SET program_name = ?, description = ?, schedule = ? WHERE id = ?",
    [programName, description, schedule, id],
  );
  return result.affectedRows;
}

// 2.3.1: delete a program, returns how many rows were deleted (0 = not found)
export async function deleteProgram(id) {
  const [result] = await pool.query(
    "DELETE FROM training_programs WHERE id = ?",
    [id],
  );
  return result.affectedRows;
}