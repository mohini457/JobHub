import api from './api';

// Register user
export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data; // Returns { success, data: { _id, name, email, role, token } }
};

// Login user
export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data; // Returns { success, data: { _id, name, email, role, token } }
};

// Get current profile
export const getUserProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};
