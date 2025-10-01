import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';

const generatePatientId = () => {
  return `PAT${Date.now()}`;
};

export const createPatient = async (req, res) => {
  try {
    const patientData = {
      ...req.body,
      patientId: generatePatientId(),
    };

    const patient = await Patient.create(patientData);
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getPatients = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    const query = search ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { patientId: { $regex: search, $options: 'i' } },
      ],
    } : {};

    const patients = await Patient.find(query)
      .sort({ createdAt: -1 })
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

export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getPatientHistory = async (req, res) => {
  try {
    const patientId = req.params.id;
    
    const [appointments, labReports] = await Promise.all([
      Appointment.find({ patient: patientId })
        .populate('doctor', 'name specialization')
        .sort({ appointmentDate: -1 }),
      LabReport.find({ patient: patientId })
        .populate('requestedBy performedBy', 'name')
        .sort({ testDate: -1 }),
    ]);

    res.json({
      appointments,
      labReports,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};