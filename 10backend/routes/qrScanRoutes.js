// 1.1.2 QR Code Scanning and Worker Validation
import express from 'express';
import * as qrScanService from '../services/qrScanService.js';
import * as qrScanController from '../controllers/qrScanController.js';

const qrScanRoutes = express.Router();

// Only a signed-in logbook account may scan
export const requireLogbook = (req, res, next) => {
    const [scheme, token] = (req.headers.authorization || '').split(' ');

    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ error: "Please sign in first." });
    }

    try {
        req.logbook = qrScanService.verifyToken(token);
        next();
    } catch {
        return res.status(401).json({ error: "Your session has expired. Please sign in again." });
    }
};

qrScanRoutes.post('/login', qrScanController.login);
qrScanRoutes.post('/scan', requireLogbook, qrScanController.validateScan);

export default qrScanRoutes;