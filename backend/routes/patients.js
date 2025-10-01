import express from "express";
import {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  getPatientHistory,
} from "../controllers/patientController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.post("/", authorize("admin", "receptionist"), createPatient);
router.get(
  "/",
  authorize("admin", "receptionist", "doctor", "lab_staff"),
  getPatients
);
router.get(
  "/:id",
  authorize("admin", "receptionist", "doctor", "lab_staff"),
  getPatientById
);
router.put("/:id", authorize("admin", "receptionist"), updatePatient);
router.get(
  "/:id/history",
  authorize("admin", "receptionist", "doctor"),
  getPatientHistory
);

export default router;
