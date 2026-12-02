// 1.2.2 Daily Attendance Monitoring and Summary
import express from 'express';
import { requireAuth } from './authRoutes.js';
import * as attendanceSummaryController from '../controllers/attendanceSummaryController.js';

const attendanceSummaryRoutes = express.Router();

// Admin only. Mounted at /worker, so the URL is GET /worker/attendance/today
attendanceSummaryRoutes.get('/attendance/today', requireAuth, attendanceSummaryController.fetchAttendanceToday);

export default attendanceSummaryRoutes;
