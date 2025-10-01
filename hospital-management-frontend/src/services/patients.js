import api from './api';

export const patientsAPI = {
  create: (patientData) => api.post('/patients', patientData),
  getAll: (params = {}) => api.get('/patients', { params }),
  getById: (id) => api.get(`/patients/${id}`),
  update: (id, patientData) => api.put(`/patients/${id}`, patientData),
  getHistory: (id) => api.get(`/patients/${id}/history`),
};