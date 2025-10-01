import api from './api';

export const labAPI = {
  uploadReport: (formData) => api.post('/lab/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getReports: (params = {}) => api.get('/lab', { params }),
  getReportById: (id) => api.get(`/lab/${id}`),
};