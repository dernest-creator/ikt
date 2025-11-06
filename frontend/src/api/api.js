import axios from 'axios';

// Базовый URL для API
const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Добавляем токен к запросам автоматически
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const userAPI = {
  getUsers: () => api.get('/users'),
  addUser: (userData) => api.post('/users', userData),
  login: (credentials) => api.post('/login', credentials),
  getProtectedData: () => api.get('/protected'),
};

export default api;

