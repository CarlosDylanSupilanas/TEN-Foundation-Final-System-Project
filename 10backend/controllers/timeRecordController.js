// 1.2.1 Time In and Time Out Recording
import * as timeRecordService from '../services/timeRecordService.js';

const handleError = (res, e) => {
    if (e.status) {
        const body = { success: false, error: e.message };
        if (e.code) body.code = e.code;
        return res.status(e.status).json(body);
    }
    console.log(e);
    res.status(500).json({ error: "Something went wrong. Please try again." });
};

// Runs after the QR check (1.1.2) has put the worker on req.worker
export const scan = async (req, res) => {
    try {
        if (!req.worker) {
            return res.status(400).json({ success: false, error: "No verified worker to record." });
        }
        const result = await timeRecordService.recordAttendance(req.worker);
        res.status(200).json(result);
    } catch (e) {
        handleError(res, e);
    }
};

export const today = async (req, res) => {
    try {
        const records = await timeRecordService.getTodayRecords();
        res.status(200).json({ success: true, records });
    } catch (e) {
        handleError(res, e);
    }
};