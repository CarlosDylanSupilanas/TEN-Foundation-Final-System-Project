// 1.1.2 QR Code Scanning and Worker Validation
import * as qrScanService from '../services/qrScanService.js';

// Errors thrown by the service carry a status (and sometimes a code)
const handleError = (res, e) => {
    if (e.status) {
        const body = { success: false, error: e.message };
        if (e.code) body.code = e.code;
        return res.status(e.status).json(body);
    }
    console.log(e);
    res.status(500).json({ error: "Something went wrong. Please try again." });
};

export const login = async (req, res) => {
    try {
        const token = await qrScanService.login(req.body?.email, req.body?.password);
        res.status(200).json({ success: true, token });
    } catch (e) {
        handleError(res, e);
    }
};

// Check the QR and confirm the worker is registered
export const scan = async (req, res) => {
    try {
        const worker = await qrScanService.validateQr(req.body?.qr);
        res.status(200).json({
            success: true,
            message: `QR code verified for ${worker.name} (${worker.workerId}).`,
            worker,
        });
    } catch (e) {
        handleError(res, e);
    }
};