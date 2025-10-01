import api from './api';

export const billingAPI = {
  createBill: (billData) => api.post('/billing', billData),
  getBills: (params = {}) => api.get('/billing', { params }),
  updatePayment: (id, paymentData) => api.patch(`/billing/${id}/payment`, paymentData),
};