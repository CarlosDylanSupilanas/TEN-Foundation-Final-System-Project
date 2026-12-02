// 1.2.2 Daily Attendance Monitoring and Summary
import pool from '../config/db.js';

const COLUMNS = `a.id, a.worker_id AS workerId, w.name, a.time_in AS timeIn, a.time_out AS timeOut`;
const FROM = `attendance a JOIN worker w ON w.worker_id = a.worker_id`;

// Attendance records for one day (date = 'YYYY-MM-DD', or null for today)
export const fetchByDate = async (date = null) => {
    const [rows] = await pool.query(
        `SELECT ${COLUMNS} FROM ${FROM}
         WHERE DATE(a.time_in) = DATE(COALESCE(?, CURDATE()))
         ORDER BY COALESCE(a.time_out, a.time_in) DESC, a.id DESC`,
        [date]
    );
    return rows;
};

// Registered Workers, Active Right Now, Total Sessions
export const fetchSummary = async (date = null) => {
    const [[counts]] = await pool.query(
        `SELECT
            (SELECT COUNT(*) FROM worker) AS registeredWorkers,
            COUNT(*) AS totalSessions,
            COALESCE(SUM(time_out IS NULL), 0) AS activeNow
         FROM attendance
         WHERE DATE(time_in) = DATE(COALESCE(?, CURDATE()))`,
        [date]
    );

    return {
        registeredWorkers: Number(counts.registeredWorkers),
        activeNow: Number(counts.activeNow),
        totalSessions: Number(counts.totalSessions),
    };
};
