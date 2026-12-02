// 1.1.2 QR Code Scanning and Worker Validation (logbook sign-in)
import pool from '../config/db.js';

export const findAccountByEmail = async (email) => {
    const [rows] = await pool.query(
        'SELECT logbook_id AS logbookId, email, password_hash AS passwordHash FROM logbook WHERE email = ?',
        [email]
    );
    return rows[0] || null;
};