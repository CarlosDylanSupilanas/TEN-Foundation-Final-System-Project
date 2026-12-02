// 1.2.2 Daily Attendance Monitoring and Summary
import * as summaryModel from '../models/attendanceSummaryModels.js';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const getDailySummary = async (rawDate) => {
    const date = rawDate ? String(rawDate) : null;
    if (date && (!DATE_PATTERN.test(date) || Number.isNaN(Date.parse(date)))) {
        const error = new Error("Invalid date.");
        error.status = 400;
        throw error;
    }

    const summary = await summaryModel.fetchSummary(date);
    const rows = await summaryModel.fetchByDate(date);

    // No Time Out = IN, has Time Out = OUT
    const records = rows.map((r) => ({
        ...r,
        status: r.timeOut ? 'OUT' : 'IN',
    }));

    return { success: true, ...summary, records };
};
