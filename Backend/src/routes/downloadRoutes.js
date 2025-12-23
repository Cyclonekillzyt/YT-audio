import express from 'express';
import { handleDownloadRequest } from '../controllers/downloadControllers.js';

const router = express.Router();

router.post("/download", handleDownloadRequest);
export default router;