import LabReport from '../models/LabReport.js';
import Patient from '../models/Patient.js';

const generateReportId = () => {
  return `LAB${Date.now()}`;
};

export const uploadLabReport = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const reportData = {
      ...req.body,
      reportId: generateReportId(),
      performedBy: req.user._id,
      fileUrl: req.file.location,
      fileKey: req.file.key,
      status: 'completed',
    };

    const labReport = await LabReport.create(reportData);
    
    const populatedReport = await LabReport.findById(labReport._id)
      .populate('patient', 'name patientId')
      .populate('requestedBy performedBy', 'name');

    res.status(201).json(populatedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLabReports = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search = '' } = req.query;
    
    const query = {
      ...(status && { status }),
      ...(search && {
        $or: [
          { testName: { $regex: search, $options: 'i' } },
          { 'patient.name': { $regex: search, $options: 'i' } },
          { reportId: { $regex: search, $options: 'i' } },
        ],
      }),
    };

    const labReports = await LabReport.find(query)
      .populate('patient', 'name patientId')
      .populate('requestedBy performedBy', 'name')
      .sort({ testDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await LabReport.countDocuments(query);

    res.json({
      labReports,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLabReportById = async (req, res) => {
  try {
    const labReport = await LabReport.findById(req.params.id)
      .populate('patient', 'name patientId dateOfBirth gender bloodGroup')
      .populate('requestedBy performedBy', 'name specialization');

    if (!labReport) {
      return res.status(404).json({ message: 'Lab report not found' });
    }

    res.json(labReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};