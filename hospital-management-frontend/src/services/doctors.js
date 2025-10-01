import api from './api';

export const doctorsAPI = {
  getDashboard: () => api.get('/doctors/dashboard'),
  getMyPatients: (params = {}) => api.get('/doctors/patients', { params }),
  createTreatment: (treatmentData) => api.post('/doctors/treatments', treatmentData),
  getPatientLabReports: (patientId) => api.get(`/doctors/patients/${patientId}/lab-reports`),
};