import axios from 'axios';

// Create an Axios instance with base configurations
// Since Vite proxy is configured, relative url '/api' will forward to 'http://localhost:5000/api'
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to format errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Format error message to be easily read by components
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      'An unexpected error occurred';
    
    return Promise.reject(new Error(message));
  }
);

export default api;
