import express from 'express';
import {
  createBill,
  getBills,
  updatePayment,
} from '../controllers/billingController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', authorize('admin', 'receptionist'), createBill);
router.get('/', authorize('admin', 'receptionist'), getBills);
router.patch('/:id/payment', authorize('admin', 'receptionist'), updatePayment);

export default router;