import axios from 'axios';

const api = axios.create({
  // Dynamically uses VITE_API_URL in production, falls back to '/api' proxy in development
  baseURL: import.meta.env.VITE_API_URL || '/api',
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
