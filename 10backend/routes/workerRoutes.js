// 1.1.1 QR Code Generation and Worker Registration
import * as workerController from '../controllers/workerController.js';
import express from 'express';
import { requireAuth } from './authRoutes.js';

const workerRoutes = express.Router();

// Valid Admin
workerRoutes.use(requireAuth);

workerRoutes.get('/all', workerController.fetchAllWorkers);
workerRoutes.post('/', workerController.registerWorker);
workerRoutes.delete('/:workerId', workerController.deleteWorker);

export default workerRoutes;
