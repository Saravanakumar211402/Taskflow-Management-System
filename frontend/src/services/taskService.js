import api from '../api/axiosConfig';

const BASE = '/api/tasks';

const taskService = {
  getAll: () => api.get(BASE).then((r) => r.data),
  getById: (id) => api.get(`${BASE}/${id}`).then((r) => r.data),
  create: (data) => api.post(BASE, data).then((r) => r.data),
  update: (id, data) => api.put(`${BASE}/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`${BASE}/${id}`),
  updateStatus: (id, status) =>
    api.patch(`${BASE}/${id}/status`, { status }).then((r) => r.data),
  assignUser: (taskId, userId) =>
    api.patch(`${BASE}/${taskId}/assign/${userId}`).then((r) => r.data),
  getByProject: (projectId) =>
    api.get(`${BASE}/project/${projectId}`).then((r) => r.data),
  getByUser: (userId) =>
    api.get(`${BASE}/user/${userId}`).then((r) => r.data),
  getByStatus: (status) =>
    api.get(`${BASE}/status/${status}`).then((r) => r.data),
};

export default taskService;
