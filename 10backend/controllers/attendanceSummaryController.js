// 1.2.2 Daily Attendance Monitoring and Summary
import * as attendanceSummaryService from '../services/attendanceSummaryService.js';

export const fetchAttendanceToday = async (req, res) => {
    try {
        const data = await attendanceSummaryService.getDailySummary(req.query.date);
        res.status(200).json(data);
    } catch (e) {
        if (e.status) return res.status(e.status).json({ error: e.message });
        console.log(e);
        res.status(500).json({ error: "Something went wrong. Please try again." });
    }
};
