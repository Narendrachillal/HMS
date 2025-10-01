import express from 'express';
import {
  getDoctorDashboard,
  getMyPatients,
  createTreatment,
  getPatientLabReports,
} from '../controllers/doctorController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('doctor'));

router.get('/dashboard', getDoctorDashboard);
router.get('/patients', getMyPatients);
router.post('/treatments', createTreatment);
router.get('/patients/:patientId/lab-reports', getPatientLabReports);

export default router;