import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:4000/api',
});

// Request: add token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response: catch expired token
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      !error.config.__isRetryRequest
    ) {
      localStorage.removeItem('token');
      window.location.href = '/login'; // force logout and redirect
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
