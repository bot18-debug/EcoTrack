import api from './api';

export const authService = {
  register: (data: any) => api.post('/users/register', data),
  login: (data: any) => api.post('/users/login', data),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
};

export const deviceService = {
  createDevice: (data: any) => api.post('/devices', data),
  getDevices: () => api.get('/devices'),
  getDevice: (id: string) => api.get(`/devices/${id}`),
  updateDevice: (id: string, data: any) => api.put(`/devices/${id}`, data),
  deleteDevice: (id: string) => api.delete(`/devices/${id}`),
};

export const consumptionService = {
  logConsumption: (data: any) => api.post('/consumption/log', data),
  getConsumption: (params?: any) => api.get('/consumption', { params }),
  getAnalytics: () => api.get('/consumption/analytics'),
  getRecommendations: () => api.get('/consumption/recommendations'),
};
