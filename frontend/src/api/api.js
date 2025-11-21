import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export const departmentsAPI = {
  list: () => API.get('/departments'),
  get: (id) => API.get(`/departments/${id}`),
  create: (payload) => API.post('/departments', payload),
  update: (id, payload) => API.put(`/departments/${id}`, payload),
  remove: (id) => API.delete(`/departments/${id}`)
};

export const employeesAPI = {
  list: (params) => API.get('/employees', { params }),
  get: (id) => API.get(`/employees/${id}`),
  create: (payload) => API.post('/employees', payload),
  update: (id, payload) => API.put(`/employees/${id}`, payload),
  remove: (id) => API.delete(`/employees/${id}`)
};
