import mongoose from 'mongoose';

const treatmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true,
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true,
  },
  diagnosis: {
    type: String,
    required: true,
  },
  symptoms: [String],
  prescription: [{
    medicine: String,
    dosage: String,
    duration: String,
    instructions: String,
  }],
  notes: String,
  followUpDate: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Treatment', treatmentSchema);