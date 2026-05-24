import api from '../api/axiosConfig';

const BASE = '/api/users';

const userService = {
  getAll: () => api.get(BASE).then((r) => r.data),
  getById: (id) => api.get(`${BASE}/${id}`).then((r) => r.data),
  create: (data) => api.post(BASE, data).then((r) => r.data),
  update: (id, data) => api.put(`${BASE}/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`${BASE}/${id}`),
};

export default userService;
