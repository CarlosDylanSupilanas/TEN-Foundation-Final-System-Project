// 1.2.1 Time In and Time Out Recording
import express from 'express';
import { requireLogbook } from './qrScanRoutes.js';
import * as timeRecordController from '../controllers/timeRecordController.js';

const timeRecordRoutes = express.Router();

// Second step of POST /logbook/scan (the first step is the QR check in 1.1.2)
timeRecordRoutes.post('/scan', requireLogbook, timeRecordController.scan);

// Today's Activity
timeRecordRoutes.get('/today', requireLogbook, timeRecordController.today);

export default timeRecordRoutes;