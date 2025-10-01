import api from './api';

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  createUser: (userData) => api.post('/admin/users', userData),
  getUsers: (params = {}) => api.get('/admin/users', { params }),
  updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};