import express from 'express';
import {
  uploadLabReport,
  getLabReports,
  getLabReportById,
} from '../controllers/labController.js';
import { protect, authorize } from '../middleware/auth.js';
import { uploadLabReport as uploadMiddleware } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);
router.use(authorize('lab_staff', 'admin'));

router.post('/upload', uploadMiddleware, uploadLabReport);
router.get('/', getLabReports);
router.get('/:id', getLabReportById);

export default router;