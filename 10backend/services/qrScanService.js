// 1.1.2 QR Code Scanning and Worker Validation
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getSecret } from '../routes/authRoutes.js';
import * as workerModel from '../models/workerModels.js';
import * as logbookModel from '../models/logbookModels.js';

const INVALID_LOGIN = "Invalid email or password!";
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);
const WORKER_ID_PATTERN = /^WRK-[0-9A-F]{6}$/;

const fail = (status, message, code) => Object.assign(new Error(message), { status, code });

// Logbook tokens use their own secret, so they can't open the admin or trainee routes.
const logbookSecret = () => `${getSecret()}:logbook`;

export const verifyToken = (token) => jwt.verify(token, logbookSecret());

// Logbook sign-in
export const login = async (rawEmail, rawPassword) => {
    const email = String(rawEmail ?? '').trim().toLowerCase();
    const password = String(rawPassword ?? '');

    if (!email || !password) throw fail(400, "Email and password are required!");
    if (email.length > 255 || password.length > 200) throw fail(401, INVALID_LOGIN);

    const account = await logbookModel.findAccountByEmail(email);
    const passwordOk = await bcrypt.compare(password, account ? account.passwordHash : DUMMY_HASH);
    if (!account || !passwordOk) throw fail(401, INVALID_LOGIN);

    return jwt.sign(
        { logbookId: account.logbookId, email: account.email },
        logbookSecret(),
        { expiresIn: '12h' }
    );
};

// Read the scanned QR text, check it, and match it to a registered worker
export const validateQr = async (rawQr) => {
    // 1) Read the QR text and check that it has the right shape
    const raw = String(rawQr ?? '');

    let payload = null;
    if (raw && raw.length <= 500) {
        try {
            payload = JSON.parse(raw);
        } catch {
            payload = null;
        }
    }

    const workerId = typeof payload?.workerId === 'string' ? payload.workerId.trim() : '';
    const name = typeof payload?.name === 'string' ? payload.name.trim().replace(/\s+/g, ' ') : '';

    if (!WORKER_ID_PATTERN.test(workerId) || !name) {
        throw fail(400, "Invalid QR code. This is not a TEN Foundation worker QR code.", 'INVALID_QR');
    }

    // 2) The worker ID and name must match a registered worker
    const [worker] = await workerModel.findWorkerByWorkerId(workerId);
    if (!worker || worker.name !== name) {
        throw fail(404, "Unregistered worker. Attendance was not recorded.", 'UNREGISTERED');
    }

    return { workerId: worker.workerId, name: worker.name };
};