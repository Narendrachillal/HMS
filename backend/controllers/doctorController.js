import Appointment from '../models/Appointment.js';
import Treatment from '../models/Treatment.js';
import Patient from '../models/Patient.js';
import LabReport from '../models/LabReport.js';

export const getDoctorDashboard = async (req, res) => {
  try {
    const doctorId = req.user._id;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [todayAppointments, totalPatients, pendingReports] = await Promise.all([
      Appointment.find({
        doctor: doctorId,
        appointmentDate: { $gte: today, $lt: tomorrow },
        status: 'scheduled',
      }).populate('patient', 'name phone'),
      
      Appointment.distinct('patient', { doctor: doctorId }),
      
      LabReport.countDocuments({
        patient: { $in: await Appointment.distinct('patient', { doctor: doctorId }) },
        status: 'pending',
      }),
    ]);

    res.json({
      todayAppointments,
      totalPatients: totalPatients.length,
      pendingReports,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyPatients = async (req, res) => {
  try {
    const doctorId = req.user._id;
    const { page = 1, limit = 10, search = '' } = req.query;

    const patientIds = await Appointment.distinct('patient', { doctor: doctorId });
    
    const query = {
      _id: { $in: patientIds },
      ...(search && {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { patientId: { $regex: search, $options: 'i' } },
        ],
      }),
    };

    const patients = await Patient.find(query)
      .sort({ name: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Patient.countDocuments(query);

    res.json({
      patients,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const createTreatment = async (req, res) => {
  try {
    const treatmentData = {
      ...req.body,
      doctor: req.user._id,
    };

    const treatment = await Treatment.create(treatmentData);
    
    // Update appointment status to completed
    await Appointment.findByIdAndUpdate(req.body.appointment, {
      status: 'completed',
    });

    res.status(201).json(treatment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getPatientLabReports = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const labReports = await LabReport.find({ patient: patientId })
      .populate('requestedBy performedBy', 'name')
      .sort({ testDate: -1 });

    res.json(labReports);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};