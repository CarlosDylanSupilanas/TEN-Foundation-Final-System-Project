// 1.2.1 Time In and Time Out Recording
import * as timeRecordModel from '../models/timeRecordModels.js';

const fail = (status, message, code) => Object.assign(new Error(message), { status, code });

// worker = { workerId, name } that already passed the QR check (1.1.2)
export const recordAttendance = async (worker) => {
    // Ignore a repeat scan within one minute
    const recent = await timeRecordModel.findRecentEvent(worker.workerId);
    if (recent) {
        throw fail(
            409,
            `${worker.name} was just recorded. Please wait a minute before scanning again.`,
            'ALREADY_LOGGED'
        );
    }

    // Only 2 scans a day: Time In, then Time Out
    const todayRecord = await timeRecordModel.findTodayRecord(worker.workerId);
    if (todayRecord && todayRecord.timeOut) {
        throw fail(409, `${worker.name} already timed in and out today.`, 'COMPLETED');
    }

    let action;
    let recordId;
    if (!todayRecord) {
        // No record today -> Time In
        recordId = await timeRecordModel.insertTimeIn(worker.workerId);
        action = 'TIME_IN';
    } else {
        // Open record -> Time Out
        const updated = await timeRecordModel.setTimeOut(todayRecord.id);
        if (!updated) {
            throw fail(409, `${worker.name} already timed in and out today.`, 'COMPLETED');
        }
        recordId = todayRecord.id;
        action = 'TIME_OUT';
    }

    const record = await timeRecordModel.findById(recordId);
    const label = action === 'TIME_IN' ? 'Time In' : 'Time Out';

    return {
        success: true,
        action,
        message: `${label} recorded for ${worker.name} (${worker.workerId}).`,
        worker: { workerId: worker.workerId, name: worker.name },
        attendance: record,
        recordedAt: action === 'TIME_IN' ? record.timeIn : record.timeOut,
    };
};

export const getTodayRecords = () => timeRecordModel.fetchToday();